import config from "../config.json";
import type { PlatformConfig } from "./types";
import { getPlatform, platformList } from "./index";
import type { DiscordUser, Guild } from "../../types";
import { getCookie, setCookie } from "../cookies";
import { setStorage } from "../storage";

export const ACTIVE_PLATFORM_COOKIE = "active_platform";
export const AUTH_CHANGE_EVENT = "orax:auth-changed";

const DEFAULT_TOKEN_TTL_SECONDS = 7 * 24 * 60 * 60;
const LAST_PLATFORM = "last_dashboard_platform";
const REMEMBER_SECONDS = 90 * 24 * 60 * 60;

export function lastDashboardPlatform() {
  const slug = getCookie(LAST_PLATFORM);
  return slug ? getPlatform(slug) : platformList.find((p) =>
    p.supportsSilentLogin && localStorage.getItem(p.cachedUserStorageKey),
  );
}

export function forgetDashboardLogin(platform: PlatformConfig) {
  setCookie(LAST_PLATFORM, "signed-out", REMEMBER_SECONDS);
  setCookie(`signed_out_${platform.slug}`, "1", REMEMBER_SECONDS);
}

export function dashboardLoginUrl() {
  const { pathname, search, hash } = window.location;
  const fragment = hash.startsWith("#ticket=") ? "" : hash;
  return `/login?resume=1&redirect=${encodeURIComponent(pathname + search + fragment)}`;
}

function notifyAuthChange(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(AUTH_CHANGE_EVENT));
}

export function getPlatformToken(platform: PlatformConfig): string | null {
  const token = getCookie(platform.cookieName);
  return token && token !== "undefined" ? token : null;
}

export function detectActivePlatform(): PlatformConfig | undefined {
  const activeSlug = getCookie(ACTIVE_PLATFORM_COOKIE);
  if (activeSlug) {
    const preferred = getPlatform(activeSlug);
    if (preferred && getPlatformToken(preferred)) {
      return preferred;
    }
  }

  const sharedToken = getCookie("token");
  if (sharedToken && sharedToken !== "undefined") {
    const matched = platformList.find(
      (platform) => getPlatformToken(platform) === sharedToken,
    );
    if (matched) return matched;
  }

  return platformList.find((platform) => Boolean(getPlatformToken(platform)));
}

export function setActivePlatformSession(
  platform: PlatformConfig,
  tokenOverride?: string,
  expiresInSeconds = DEFAULT_TOKEN_TTL_SECONDS,
): void {
  const token = tokenOverride ?? getPlatformToken(platform);
  if (!token) return;
  setCookie(ACTIVE_PLATFORM_COOKIE, platform.slug, expiresInSeconds);
  setCookie(LAST_PLATFORM, platform.slug, REMEMBER_SECONDS);
  setCookie(`signed_out_${platform.slug}`, "", 0);
  setCookie("token", token, expiresInSeconds);
  notifyAuthChange();
}

/** Shape returned by the orax bot's `exchange_oauth_code` endpoint. */
export interface TokenExchangeResponse {
  access_token?: string;
  token_type?: string;
  expires_in?: number;
  refresh_token?: string;
  scope?: string;
  message?: string;
  result?: boolean;
  error?: number;
}

/**
 * Exchange an OAuth authorization code for an access token via the orax
 * bot API. Works for every platform registered in the dashboard.
 */
export async function exchangeOauthCode(
  platform: PlatformConfig,
  code: string,
  redirectUri?: string,
): Promise<TokenExchangeResponse> {
  const res = await fetch(`${config.apiV2}exchange_oauth_code`, {
    method: "POST",
    body: JSON.stringify({
      platform: platform.slug,
      token: code,
      redirect_uri: redirectUri,
    }),
    headers: { "Content-Type": "text/plain;charset=UTF-8" },
  });
  return (await res.json()) as TokenExchangeResponse;
}

/**
 * Persist an access token for the active platform.
 *
 * Writes both the per-platform cookie (so the login page can detect the
 * active session) and the shared `token` cookie (so existing components
 * that call `getCookie("token")` keep working without modification).
 */
export function persistPlatformToken(
  platform: PlatformConfig,
  token: string,
  expiresInSeconds: number,
): void {
  setCookie(platform.cookieName, token, expiresInSeconds);
  setCookie("token", token, expiresInSeconds);
  if (token) {
    setCookie(ACTIVE_PLATFORM_COOKIE, platform.slug, expiresInSeconds);
    setCookie(LAST_PLATFORM, platform.slug, REMEMBER_SECONDS);
    setCookie(`signed_out_${platform.slug}`, "", 0);
  } else if (getCookie(ACTIVE_PLATFORM_COOKIE) === platform.slug) {
    setCookie(ACTIVE_PLATFORM_COOKIE, "", 0);
  }
  notifyAuthChange();
}

/** Clear every cookie tied to a platform session. Useful at logout time. */
export function clearPlatformToken(platform: PlatformConfig): void {
  setCookie(platform.cookieName, "", 0);
  if (getCookie(ACTIVE_PLATFORM_COOKIE) === platform.slug) {
    setCookie(ACTIVE_PLATFORM_COOKIE, "", 0);
  }
  const nextActive = platformList.find(
    (other) => other.slug !== platform.slug && Boolean(getPlatformToken(other)),
  );
  if (nextActive) {
    const nextToken = getPlatformToken(nextActive)!;
    setCookie(
      ACTIVE_PLATFORM_COOKIE,
      nextActive.slug,
      DEFAULT_TOKEN_TTL_SECONDS,
    );
    setCookie("token", nextToken, DEFAULT_TOKEN_TTL_SECONDS);
  } else {
    setCookie("token", "", 0);
  }
  notifyAuthChange();
}

/** Fetch the logged-in user profile from the platform's REST API. */
export async function fetchPlatformUser(
  platform: PlatformConfig,
  token: string,
): Promise<DiscordUser> {
  return fetchPlatformResource(platform, token, "user") as Promise<DiscordUser>;
}

/** Fetch the logged-in user's guild list from the platform's REST API. */
export async function fetchPlatformGuilds(
  platform: PlatformConfig,
  token: string,
): Promise<Guild[]> {
  return fetchPlatformResource(platform, token, "guilds") as Promise<Guild[]>;
}

/**
 * Internal helper that routes the request either directly to the
 * provider (Discord-style APIs with CORS) or through the bot's
 * `proxy_platform_api` endpoint (Fluxer-style APIs without CORS).
 */
async function fetchPlatformResource(
  platform: PlatformConfig,
  token: string,
  resource: "user" | "guilds",
): Promise<unknown> {
  if (platform.proxyThroughBackend) {
    const res = await fetch(`${config.apiV2}proxy_platform_api`, {
      method: "POST",
      body: JSON.stringify({
        platform: platform.slug,
        token,
        resource,
      }),
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
    });
    return res.json();
  }

  const url = resource === "user" ? platform.userEndpoint : platform.guildsEndpoint;
  const res = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
      Authorization: "Bearer " + token,
    },
  });
  return res.json();
}

/**
 * Filter the raw guild list from a platform to only the guilds the user
 * can administer. Cached locally so we don't refetch on every page load.
 */
export function filterAdminGuilds(
  platform: PlatformConfig,
  guilds: Guild[],
): Guild[] {
  return guilds
    .filter((guild) => platform.isAdmin(guild))
    .map((guild) => ({
      id: guild.id,
      name: guild.name,
      icon: guild.icon,
      owner: guild.owner,
      permissions: guild.permissions,
      permissions_new: guild.permissions_new,
    }));
}

/** Cache the user profile + admin guild list in localStorage. */
export function cachePlatformSession(
  platform: PlatformConfig,
  user: DiscordUser,
  adminGuilds: Guild[],
): void {
  setStorage(platform.cachedUserStorageKey, JSON.stringify(user));
  setStorage(platform.cachedGuildsStorageKey, JSON.stringify(adminGuilds));
}
