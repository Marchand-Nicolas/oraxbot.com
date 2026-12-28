import { useEffect, useRef, useState } from "react";
import config from "../utils/config.json";
import Link from "next/link";
import styles from "../styles/PlatformLogin.module.css";
import { platformList, getPlatform } from "../utils/platforms";
import type { PlatformConfig } from "../utils/platforms/types";
import {
  detectActivePlatform,
  lastDashboardPlatform,
  fetchPlatformUser,
  exchangeOauthCode,
  getPlatformToken,
  persistPlatformToken,
  setActivePlatformSession,
} from "../utils/platforms/oauth";
import { getCookie, setCookie } from "../utils/cookies";
import { notify } from "./ui/NotificationSystem";
import Loading from "./Loading";
import LocalizedHead from "./LocalizedHead";
import { createTranslator, type LanguageCode } from "../utils/i18n";

const LOGIN_PATH = "/login";

type LoginAction = "publish" | "join" | "vote" | "explore";

interface LoginHubProps {
  autoRedirect?: boolean;
  lang?: LanguageCode;
}

/**
 * Platform chooser + OAuth callback handler shared by the `/dashboard`
 * and `/login` entry points.
 *
 * Responsibilities:
 *  - If the OAuth provider sent us back here with `?code=...&state=...`,
 *    exchange the code with the platform encoded in `state`, persist the
 *    token, and redirect to the right dashboard.
 *  - When `autoRedirect` is true (the `/dashboard` behaviour), bounce
 *    users that already have a valid session straight to their platform
 *    dashboard. When false (the `/login` behaviour), the chooser is
 *    always shown so they can switch accounts or platforms.
 *  - Otherwise render a button per registered platform that starts the
 *    OAuth flow with `state=/dashboard/<slug>` so the callback can route
 *    the user back correctly.
 *
 * Adding a new platform only requires registering it in
 * `utils/platforms/index.ts` — this component renders a button for every
 * entry.
 */
export default function LoginHub({
  autoRedirect = false,
  lang = "en",
}: LoginHubProps) {
  const t = createTranslator(lang);

  const [status, setStatus] = useState<
    "loading" | "ready" | "exchanging"
  >("loading");
  const [redirectTarget, setRedirectTarget] = useState<string | null>(null);
  const [loginAction, setLoginAction] = useState<LoginAction | null>(null);

  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void handleEntry();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleEntry() {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const stateParam = params.get("state");
    const dashboardState = stateParam?.startsWith("dashboard.") || stateParam?.startsWith("group.");
    const pending = dashboardState && stateParam ? readDashboardLogin(stateParam) : null;
    if (dashboardState && !pending) {
      cleanOAuthQuery();
      setStatus("ready");
      return;
    }
    const redirectParam = pending?.path ?? sanitizeRedirectPath(params.get("redirect"));
    const actionParam = resolveLoginAction(
      params.get("action"),
      redirectParam,
    );

    if (redirectParam) setRedirectTarget(redirectParam);
    if (actionParam) setLoginAction(actionParam);

    if (!code && (pending || params.has("error"))) {
      cleanOAuthQuery();
      setStatus("ready");
      return;
    }
    if (redirectParam && !code && window.location.hash.startsWith("#ticket=")) {
      const ticket = window.location.hash.slice(8);
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
      const discord = getPlatform("discord");
      if (discord && redirectParam.startsWith("/dashboard/discord/ownedgroup/")) {
        if (getPlatformToken(discord)) {
          window.location.replace(redirectParam);
          return;
        }
        const userId = await redeemTicket(redirectParam, ticket);
        if (userId && startDashboardLogin(discord, redirectParam, true, userId)) return;
      }
      setStatus("ready");
      return;
    }
    if (!code && redirectParam && params.get("resume") === "1") {
      const platform = dashboardPlatform(redirectParam);
      if (platform?.supportsSilentLogin) {
        if (getPlatformToken(platform)) {
          window.location.replace(redirectParam);
          return;
        }
        if (startDashboardLogin(platform, redirectParam, true)) return;
      }
    }
    if (code) {
      const targetPlatform = pending ? getPlatform(pending.slug) : resolvePlatformFromState(stateParam);

      if (!targetPlatform) {
        notify.error(
          t("notifications.loginFailedTitle"),
          t("notifications.loginFailedPlatformDesc"),
        );
        cleanOAuthQuery();
        setStatus("ready");
        return;
      }

      setStatus("exchanging");
      try {
        const response = await exchangeOauthCode(targetPlatform, code);
        if (pending?.userId) {
          const user = response.access_token && await fetchPlatformUser(targetPlatform, response.access_token);
          if (!user || user.id !== pending.userId) {
            cleanOAuthQuery();
            setStatus("ready");
            return;
          }
        }
        if (!response.access_token || response.access_token === "undefined") {
          notify.error(
            t("notifications.loginFailedTitle"),
            t("notifications.loginFailedDesc"),
          );
          cleanOAuthQuery();
          setStatus("ready");
          return;
        }

        const expiresIn =
          typeof response.expires_in === "number" ? response.expires_in : 0;
        persistPlatformToken(
          targetPlatform,
          response.access_token,
          Math.max(expiresIn - 1000, 60),
        );

        // If state points somewhere other than the platform root (e.g. a
        // deep link the user wanted to land on post-login), honour it as
        // long as it is a relative path.
        const decodedState = pending?.path ?? sanitizeRedirectPath(decodeStateParam(stateParam));
        const deepLink =
          decodedState &&
          decodedState.startsWith("/") &&
          decodedState !== `/dashboard/${targetPlatform.slug}`
            ? decodedState
            : `/dashboard/${targetPlatform.slug}`;

        window.location.replace(deepLink);
        return;
      } catch (error) {
        notify.error(
          t("notifications.loginFailedTitle"),
          t("notifications.loginFailedRetry"),
        );
        cleanOAuthQuery();
        setStatus("ready");
        return;
      }
    }

    // Already logged in to a platform? Bounce to its dashboard, but only
    // when the caller opted into the auto-redirect behaviour.
    if (autoRedirect) {
      const active = detectActivePlatform();
      const activePlatform = active ?? lastDashboardPlatform();
      if (activePlatform) {
        if (redirectParam && active) {
          window.location.href = appendPlatformParam(
            redirectParam,
            activePlatform.slug,
          );
          return;
        }
        const forwardParams = new URLSearchParams();
        const guild = params.get("guild");
        const oraxPlus = params.get("orax_plus");
        const sessionId = params.get("session_id");
        const supporter = params.get("supporter");
        if (guild) forwardParams.set("guild", guild);
        if (oraxPlus) forwardParams.set("orax_plus", oraxPlus);
        if (sessionId) forwardParams.set("session_id", sessionId);
        if (supporter) forwardParams.set("supporter", supporter);
        const query = forwardParams.toString();
        const destination =
          !guild && (oraxPlus === "success" || sessionId)
            ? `/dashboard/${activePlatform.slug}/settings`
            : `/dashboard/${activePlatform.slug}`;
        const target = redirectParam ?? `${destination}${query ? `?${query}` : ""}`;
        if (active) {
          window.location.replace(target);
          return;
        }
        if (dashboardPlatform(target) === activePlatform) {
          setRedirectTarget(target);
          if (startDashboardLogin(activePlatform, target, true)) return;
        }
      }
    }

    setStatus("ready");
  }

  function handleLoginClick(platform: PlatformConfig) {
    const destination = redirectTarget
      ? appendPlatformParam(redirectTarget, platform.slug)
      : `/dashboard/${platform.slug}`;

    // Already logged in to this platform? Skip the OAuth flow and drop
    // the user straight into their destination.
    const token = getPlatformToken(platform);
    if (token) {
      setActivePlatformSession(platform, token);
      window.location.href = destination;
      return;
    }

    // Mirror any other platform token out of the shared `token` cookie so
    // the new platform's session is the one that becomes active.
    const other = detectActivePlatform();
    if (other && other.slug !== platform.slug) {
      // keep the per-platform cookie; just clear the shared alias.
      setCookie("token", "", 0);
    }
    if (dashboardPlatform(destination) === platform &&
        startDashboardLogin(platform, destination, false)) return;
    window.location.href = buildAuthorizeUrl(platform, destination);
  }

  if (status === "loading" || status === "exchanging") {
    return (
      <div className={styles.container}>
        <div className={styles.spinnerContainer}>
          <div className="spinner" aria-hidden="true" />
          <span>
            {status === "exchanging"
              ? t("login.exchanging")
              : t("login.loading")}
          </span>
        </div>
        <Loading />
      </div>
    );
  }

  const subtitleText =
    loginAction === "publish"
      ? t("login.subtitlePublish")
      : loginAction === "join"
        ? t("login.subtitleJoin")
        : loginAction === "vote"
          ? t("login.subtitleVote")
          : loginAction === "explore"
            ? t("login.subtitleExplore")
            : redirectTarget
              ? t("login.subtitleContinue")
              : t("login.pageSubtitle");

  return (
    <>
      <LocalizedHead
        lang={lang}
        path={LOGIN_PATH}
        title={t("login.metaTitle")}
        description={t("login.metaDescription")}
        keywords={t("login.metaKeywords")}
        imageAlt={t("login.ogImageAlt")}
        noindex
      />
      <div className={styles.container}>
        <div className={styles.card}>
          <img
            src="/logo.webp"
            alt={t("login.ogImageAlt")}
            className={styles.logo}
            width={56}
            height={56}
          />
          <h1 className={styles.title}>{t("login.pageTitle")}</h1>
          <p className={styles.subtitle}>{subtitleText}</p>
          <div className={styles.buttonList}>
            {platformList.filter((platform) =>
              !redirectTarget || !dashboardPlatform(redirectTarget) || dashboardPlatform(redirectTarget) === platform,
            ).map((platform) => (
              <button
                key={platform.slug}
                type="button"
                className={styles.button}
                style={{
                  background:
                    platform.brandGradient ?? platform.brandColor,
                }}
                onClick={() => handleLoginClick(platform)}
              >
                <PlatformIcon platform={platform} />
                <span>
                  {t("login.loginWith", { platform: platform.label })}
                </span>
              </button>
            ))}
          </div>
          <p className={styles.footer}>
            {t("login.newHere")}{" "}
            <Link href="/">{t("login.learnMore")}</Link>
          </p>
        </div>
      </div>
    </>
  );
}

function PlatformIcon({ platform }: { platform: PlatformConfig }) {
  return (
    <img
      src={platform.logoPath}
      alt=""
      className={styles.buttonIcon}
      width={22}
      height={22}
    />
  );
}

/**
 * Builds the OAuth authorize URL for a platform and embeds the post-login
 * destination in the `state` param so the callback page can route it.
 */
function buildAuthorizeUrl(
  platform: PlatformConfig,
  destination?: string,
): string {
  const target = destination || `/dashboard/${platform.slug}`;
  const stateParam = encodeURIComponent(target);
  const sep = platform.authorizeUrl.includes("?") ? "&" : "?";
  return `${platform.authorizeUrl}${sep}state=${stateParam}`;
}

function decodeStateParam(state: string | null): string | null {
  if (!state) return null;
  try {
    return decodeURIComponent(state);
  } catch {
    return state;
  }
}

/** Try to extract a registered platform slug from the OAuth state param. */
function resolvePlatformFromState(
  state: string | null,
): PlatformConfig | undefined {
  if (!state) {
    // Legacy callback without state — assume Discord (the original flow).
    return getPlatform("discord");
  }
  const decoded = decodeStateParam(state) ?? state;
  const match = decoded.match(/^\/dashboard\/([^/?#]+)/);
  if (match) {
    return getPlatform(match[1]);
  }
  // Deep links from the interserver-group join or explore flow carry the
  // platform in the query string (e.g. "/join/123?platform=fluxer" or
  // "/explore?action=publish&platform=fluxer"); legacy links without it
  // default to Discord.
  if (decoded.startsWith("/")) {
    try {
      const targetUrl = new URL(decoded, window.location.origin);
      const platform = getPlatform(targetUrl.searchParams.get("platform"));
      if (platform) return platform;
    } catch {}
    if (decoded.startsWith("/join/") || decoded.startsWith("/explore")) {
      return getPlatform("discord");
    }
  }
  if (getPlatform(decoded)) {
    return getPlatform(decoded);
  }
  return undefined;
}

function sanitizeRedirectPath(redirect: string | null): string | null {
  if (!redirect) return null;
  const trimmed = redirect.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || /[\\\r\n\t]/.test(trimmed)) return null;
  return trimmed;
}

async function redeemTicket(path: string, ticket: string): Promise<string | null> {
  if (!/^[\w-]{43}$/.test(ticket)) return null;
  const url = new URL(path, window.location.origin);
  const groupId = url.pathname.match(/^\/dashboard\/discord\/ownedgroup\/(\d+)\/?$/)?.[1];
  const guildId = url.searchParams.get("guild");
  if (!guildId || !groupId) return null;
  try {
    const response = await fetch(`${config.apiV2}dashboard_ticket`, {
      method: "POST",
      body: JSON.stringify({ ticket, groupId, guildId }),
      signal: AbortSignal.timeout(5000),
    });
    const data = await response.json();
    return typeof data.userId === "string" ? data.userId : null;
  } catch {
    return null;
  }
}

interface DashboardLogin {
  path: string;
  slug: string;
  expires: number;
  userId?: string;
}

function dashboardPlatform(path: string) {
  const slug = sanitizeRedirectPath(path)?.match(/^\/dashboard\/([^/?#]+)/)?.[1];
  return platformList.find((platform) => platform.slug === slug);
}

function startDashboardLogin(platform: PlatformConfig, path: string, silent: boolean, userId?: string): boolean {
  try {
    if (dashboardPlatform(path) !== platform) return false;
    if (silent) {
      if (!platform.supportsSilentLogin || getCookie(`signed_out_${platform.slug}`)) return false;
      const key = `last_silent_login:${platform.slug}`;
      if (Date.now() - Number(sessionStorage.getItem(key)) < 30000) return false;
      sessionStorage.setItem(key, String(Date.now()));
    }
    const state = `dashboard.${crypto.randomUUID()}`;
    const login: DashboardLogin = { path, slug: platform.slug, userId, expires: Date.now() + 600000 };
    sessionStorage.setItem(state, JSON.stringify(login));
    const url = new URL(platform.authorizeUrl);
    url.searchParams.set("state", state);
    if (silent) url.searchParams.set("prompt", "none");
    window.location.replace(url.href);
    return true;
  } catch {
    return false;
  }
}

function readDashboardLogin(state: string): DashboardLogin | null {
  try {
    const raw = sessionStorage.getItem(state);
    sessionStorage.removeItem(state);
    if (!raw) return null;
    const login: DashboardLogin = JSON.parse(raw);
    if (login.expires <= Date.now() || dashboardPlatform(login.path)?.slug !== login.slug) return null;
    return login;
  } catch {
    return null;
  }
}

function appendPlatformParam(path: string, platformSlug: string): string {
  if (dashboardPlatform(path)?.slug === platformSlug) return path;
  try {
    const url = new URL(path, "https://oraxbot.com");
    url.searchParams.set("platform", platformSlug);
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    const sep = path.includes("?") ? "&" : "?";
    return `${path}${sep}platform=${encodeURIComponent(platformSlug)}`;
  }
}

function resolveLoginAction(
  actionParam: string | null,
  redirectPath: string | null,
): LoginAction | null {
  if (
    actionParam === "publish" ||
    actionParam === "join" ||
    actionParam === "vote" ||
    actionParam === "explore"
  ) {
    return actionParam;
  }

  if (redirectPath) {
    try {
      const url = new URL(redirectPath, "https://oraxbot.com");
      const redirectAction = url.searchParams.get("action");
      if (
        redirectAction === "publish" ||
        redirectAction === "join" ||
        redirectAction === "vote"
      ) {
        return redirectAction;
      }
      if (url.pathname.startsWith("/explore")) {
        return "explore";
      }
      if (url.pathname.startsWith("/join/")) {
        return "join";
      }
    } catch {}
  }

  return null;
}

function cleanOAuthQuery() {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  url.searchParams.delete("code");
  url.searchParams.delete("state");
  window.history.replaceState({}, document.title, url.toString());
}
