import type { GetServerSideProps } from "next";
import styles from "../../../styles/Dashboard.module.css";
import type {
  DiscordUser,
  Guild,
  GuildData,
  GuildSettings,
} from "../../../types";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { renderWithRoot } from "../../../utils/reactRoot";
import CreateGroupMenu from "../../../components/dashboard/CreateGroupMenu";
import Settings from "../../../components/dashboard/Settings";
import UserMenu from "../../../components/dashboard/UserMenu";
import Loading from "../../../components/Loading";
import GuildIcon from "../../../components/GuildIcon";
import HiddenMenu from "../../../components/ui/hiddenMenu";
import { notify } from "../../../components/ui/NotificationSystem";
import OraxPlusPaywallModal from "../../../components/ui/OraxPlusPaywallModal";
import OraxPlusApplyModal from "../../../components/ui/OraxPlusApplyModal";
import OraxPlusSupportModal, {
  ORAX_THANK_YOU_ROWS,
} from "../../../components/ui/OraxPlusSupportModal";
import StarIcon from "../../../components/ui/icons/StarIcon";
import ErrorBoundary from "../../../components/ui/ErrorBoundary";
import {
  startOraxPlusCheckout as startCheckout,
  trackOraxPlusDashboard,
  startOraxPlusVote as startVote,
  type OraxPlusCustomAmount,
  type OraxPlusOrigin,
  changeOraxPlusServer,
} from "../../../utils/oraxPlus";
import {
  setActiveTokenCookie,
  setAuthRedirectTarget,
} from "../../../utils/apiClient";
import { getPlatform, type PlatformConfig } from "../../../utils/platforms";
import { platformApi } from "../../../utils/platformApi";
import { usePlatformAuth } from "../../../hooks/usePlatformAuth";
import { setGlobalLanguage, getVoteLabel, t as tt } from "../../../utils/i18n";
import {
  LanguageProvider,
  useBrowserLanguage,
} from "../../../hooks/useLanguage";
import { useOraxPlusVotePolling } from "../../../hooks/useOraxPlusVotePolling";
import {
  getOraxPlusPricing,
  getPricingRegion,
  type PricingRegion,
} from "../../../utils/pricing";

interface PlatformDashboardPageProps {
  pricingRegion: PricingRegion;
}

export const getServerSideProps: GetServerSideProps<
  PlatformDashboardPageProps
> = async ({ req }) => ({
  props: {
    pricingRegion: getPricingRegion(req.headers["x-vercel-ip-country"]),
  },
});

function formatRemainingPlanTime(expiresAt?: string | null) {
  if (!expiresAt) return null;

  const expiresAtTime = new Date(expiresAt).getTime();
  if (Number.isNaN(expiresAtTime)) return null;

  const remainingMs = expiresAtTime - Date.now();
  if (remainingMs <= 0) return tt("time.lessThanMinute");

  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (remainingMs >= day) {
    const days = Math.ceil(remainingMs / day);
    return days === 1
      ? tt("time.oneDay", { count: days })
      : tt("time.multipleDays", { count: days });
  }

  if (remainingMs >= hour) {
    const hours = Math.ceil(remainingMs / hour);
    return hours === 1
      ? tt("time.oneHour", { count: hours })
      : tt("time.multipleHours", { count: hours });
  }

  const minutes = Math.ceil(remainingMs / minute);
  return minutes === 1
    ? tt("time.oneMinute", { count: minutes })
    : tt("time.multipleMinutes", { count: minutes });
}

/**
 * Thin Next.js page wrapper that resolves the platform from the URL and
 * redirects to the login hub when the slug is unknown.
 */
export default function PlatformDashboardPage({
  pricingRegion,
}: PlatformDashboardPageProps) {
  const router = useRouter();
  const platformSlug = router.query.platform;
  const platform =
    typeof platformSlug === "string" ? getPlatform(platformSlug) : undefined;

  useEffect(() => {
    if (!router.isReady) return;
    if (!platform) {
      window.location.href = "/dashboard";
    }
  }, [router.isReady, platform]);

  if (!platform) {
    return <Loading />;
  }

  return (
    <Dashboard
      key={platform.slug}
      platform={platform}
      pricingRegion={pricingRegion}
    />
  );
}

function Dashboard({
  platform,
  pricingRegion,
}: {
  platform: PlatformConfig;
  pricingRegion: PricingRegion;
}) {
  const router = useRouter();
  const { user, guilds, loading } = usePlatformAuth(platform);
  const lang = useBrowserLanguage();

  const [activeUser, setActiveUser] = useState<DiscordUser | undefined>(
    undefined,
  );
  const [activeGuilds, setActiveGuilds] = useState<Guild[]>([]);
  const [guildDatas, setGuildDatas] = useState<GuildData>({});
  const [batchGuildDatas, setBatchGuildDatas] = useState<
    Record<string, GuildData>
  >({});
  const [batchLoadedKey, setBatchLoadedKey] = useState<string>("");
  const [settings, setSettings] = useState<GuildSettings>({
    lang: 0,
    public: false,
    public_link: "",
    default: true,
  });
  const [paymentProgress, setPaymentProgress] = useState(0);
  const [refreshGuildDatas, setRefreshGuildDatas] = useState(false);
  const [showGroupLimitModal, setShowGroupLimitModal] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [showOraxPlusApply, setShowOraxPlusApply] = useState(false);
  const [purchaseGuildId, setPurchaseGuildId] = useState<string>("");
  const [purchaseExtraSupport, setPurchaseExtraSupport] = useState(false);
  const [isWaitingForActivation, setIsWaitingForActivation] = useState(false);
  const [applySubmitting, setApplySubmitting] = useState(false);
  const [lastLoadedGuildId, setLastLoadedGuildId] = useState("");
  const [navOpen, setNavOpen] = useState(false);
  const activationPollAttemptsRef = useRef(0);

  // Mirror the auth hook's loaded data into local state so the rest of the
  // component (originally written with setUser/setGuilds calls) keeps working.
  useEffect(() => {
    setActiveUser(user);
  }, [user]);
  useEffect(() => {
    setActiveGuilds(guilds);
  }, [guilds]);

  // Configure the shared API client to use this platform's token cookie and
  // redirect target. Existing components that read getCookie("token") also
  // work because the auth hook mirrors the token into the shared `token`
  // cookie via persistPlatformToken().
  useEffect(() => {
    setActiveTokenCookie(platform.cookieName);
    setAuthRedirectTarget(`/dashboard/${platform.slug}`);
  }, [platform]);

  useEffect(() => {
    if (!navOpen) return;
    function handleKeydown(event: KeyboardEvent) {
      if (event.key === "Escape") setNavOpen(false);
    }
    document.addEventListener("keydown", handleKeydown);
    return () => document.removeEventListener("keydown", handleKeydown);
  }, [navOpen]);

  const activeGuildIdsKey = activeGuilds.map((g) => g.id).join(",");
  const isBatchPending =
    Boolean(activeGuildIdsKey) && batchLoadedKey !== activeGuildIdsKey;

  useEffect(() => {
    if (!activeGuildIdsKey) return;
    let cancelled = false;
    const guildIds = activeGuildIdsKey.split(",");

    platformApi<{ result?: boolean; servers?: GuildData[] }>(
      "get_servers_data_batch",
      {
        guildIds,
      },
    )
      .then((res) => {
        if (cancelled) return;
        if (res.result && res.servers) {
          const serversById = res.servers.reduce<Record<string, GuildData>>(
            (acc, server) => {
              if (typeof server.guildId === "string")
                acc[server.guildId] = server;
              return acc;
            },
            {},
          );
          setBatchGuildDatas(serversById);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          console.error("Error fetching batch server data:", error);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setBatchLoadedKey(activeGuildIdsKey);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeGuildIdsKey, platform]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const oraxPlusResult = params.get("orax_plus");
    const stripeSessionId = params.get("session_id");
    const extraSupport = params.get("supporter") === "extra";
    if (oraxPlusResult === "success" || stripeSessionId) {
      const guildFromUrl = params.get("guild");
      if (oraxPlusResult === "success" && guildFromUrl) {
        setPurchaseGuildId(guildFromUrl);
        setPurchaseExtraSupport(extraSupport);
        setIsWaitingForActivation(true);
      } else if (!guildFromUrl) {
        window.location.replace(
          `/dashboard/${platform.slug}/settings?orax_plus=success${extraSupport ? "&supporter=extra" : ""}`,
        );
        return;
      }
      const cleaned = new URLSearchParams(window.location.search);
      cleaned.delete("orax_plus");
      cleaned.delete("session_id");
      cleaned.delete("supporter");
      const search = cleaned.toString();
      const newUrl =
        window.location.pathname +
        (search ? `?${search}` : "") +
        window.location.hash;
      window.history.replaceState({}, "", newUrl);
    } else if (oraxPlusResult === "cancelled") {
      notify.error(
        tt("notifications.checkoutCancelledTitle"),
        tt("notifications.checkoutCancelledDesc"),
      );
    }
  }, []);

  function endImgLoading(guildId: string) {
    const guildElement = document.getElementById("guild_" + guildId);
    guildElement?.classList.remove("loading");
  }

  const urlGuildId =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("guild")
      : "";
  const guildId =
    urlGuildId || activeGuilds.find((g) => platform.isAdmin(g))?.id || "";
  let guild: Guild | undefined = activeGuilds.find(
    (guild) => guild.id === guildId,
  );

  if (!guild) {
    if (activeGuilds.length > 0) {
      guild = activeGuilds.find((guild) => platform.isAdmin(guild));
    }
    if (!guild)
      guild = {
        id: "",
        name: "",
        icon: "",
        owner: false,
        permissions: 2147483647,
        permissions_new: "4398046511103",
      };
  }

  const purchaseGuild =
    activeGuilds.find((g) => g.id === purchaseGuildId) ?? undefined;

  const ownedGroupsCount = guildDatas.ownedGroups?.length || 0;
  const oraxPlus = guildDatas.oraxPlus;
  const groupLimit = oraxPlus?.limits?.groupsPerGuild || 2;
  const channelLimit = oraxPlus?.limits?.channelsPerGroup || 5;
  const voteProvider = platform.vote;
  const pricing = getOraxPlusPricing(pricingRegion, lang);
  setGlobalLanguage(lang);
  const voteLabelText = voteProvider
    ? getVoteLabel(lang, voteProvider.provider)
    : "";
  const voteSource =
    voteProvider?.provider === "fluxerlist" ? "fluxerlist_vote" : "topgg_vote";
  const votePlanExpiresIn =
    oraxPlus?.active && oraxPlus.entitlement?.source === voteSource
      ? formatRemainingPlanTime(oraxPlus.entitlement.expiresAt)
      : null;
  const source = oraxPlus?.entitlement?.source;
  const isPaidSupporter = Boolean(
    oraxPlus?.active && (source === "stripe" || source === "stripe_lifetime"),
  );
  const isBattleReward = Boolean(
    oraxPlus?.active && source === "battle_reward",
  );
  const battleRewardExpiresIn = isBattleReward
    ? formatRemainingPlanTime(oraxPlus?.entitlement?.expiresAt)
    : null;
  const showVoteButton =
    voteProvider && (!oraxPlus?.active || source === voteSource);
  const showMonthlyButton =
    !oraxPlus?.active || source === voteSource || isBattleReward;
  const showLifetimeButton =
    !oraxPlus?.active ||
    source === voteSource ||
    source === "stripe" ||
    isBattleReward;
  const isAtGroupLimit = ownedGroupsCount >= groupLimit;

  const startOraxPlusCheckout = (
    plan?: "monthly" | "lifetime",
    origin: OraxPlusOrigin = "dashboard",
    customAmount?: OraxPlusCustomAmount,
  ) =>
    startCheckout(guildId as string, undefined, plan, undefined, {
      origin,
      amountCents: customAmount?.amountCents,
      currency: customAmount?.currency,
      aboveMinimum: customAmount?.aboveMinimum,
    });

  const { startPolling: startVotePolling } = useOraxPlusVotePolling({
    guildId,
    oraxPlus,
    refresh: () => setRefreshGuildDatas(true),
  });

  async function startOraxPlusVote(origin: OraxPlusOrigin = "dashboard") {
    const result = await startVote(guildId as string, platform, origin);

    if (result.activated) {
      setRefreshGuildDatas(true);
      return;
    }

    if (result.voteOpened) {
      startVotePolling(oraxPlus?.entitlement?.expiresAt || null);
    }
  }

  useEffect(() => {
    if (!isWaitingForActivation || !purchaseGuildId) return;
    // Wait until the dashboard has resolved the active guild list — on the
    // first render after returning from Stripe, `guild?.id` is still the
    // empty-string fallback because `activeGuilds` hasn't been populated
    // by `usePlatformAuth` yet.
    if (!guild?.id) return;
    if (guild.id !== purchaseGuildId) {
      setIsWaitingForActivation(false);
      return;
    }

    activationPollAttemptsRef.current = 0;
    setRefreshGuildDatas(true);

    const intervalId = window.setInterval(() => {
      activationPollAttemptsRef.current += 1;
      setRefreshGuildDatas(true);

      if (activationPollAttemptsRef.current >= 24) {
        window.clearInterval(intervalId);
        setIsWaitingForActivation(false);
        notify.error(
          tt("oraxPlus.activationTimeoutTitle"),
          tt("oraxPlus.activationTimeoutDesc"),
          { duration: 8000 },
        );
      }
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [guild?.id, isWaitingForActivation, purchaseGuildId]);

  useEffect(() => {
    if (!isWaitingForActivation) return;
    if (!guild?.id) return;
    if (guild.id !== purchaseGuildId) return;

    const status = guildDatas.oraxPlus;
    if (!status?.active) return;
    const source = status.entitlement?.source;
    if (source !== "stripe" && source !== "stripe_lifetime") return;

    setIsWaitingForActivation(false);
    setShowOraxPlusApply(true);
  }, [guild?.id, isWaitingForActivation, purchaseGuildId, guildDatas.oraxPlus]);

  async function handleApplyConfirm(selectedGuildId: string) {
    if (selectedGuildId === purchaseGuildId) {
      setShowOraxPlusApply(false);
      return;
    }

    setApplySubmitting(true);
    try {
      const res = await changeOraxPlusServer(selectedGuildId);
      if (res?.result) {
        notify.success(
          tt("oraxPlus.transferTitle"),
          tt("oraxPlus.transferDesc"),
        );
        setShowOraxPlusApply(false);
        setPurchaseGuildId("");
        setBatchGuildDatas({});
      } else {
        notify.error(
          tt("oraxPlus.transferFailedTitle"),
          res?.message || tt("oraxPlus.transferFailedDesc"),
        );
      }
    } catch (error) {
      notify.error(
        tt("oraxPlus.transferFailedTitle"),
        error instanceof Error
          ? error.message
          : tt("oraxPlus.transferFailedDesc"),
      );
    } finally {
      setApplySubmitting(false);
    }
  }

  function handleApplyClose() {
    if (applySubmitting) return;
    setShowOraxPlusApply(false);
  }

  useEffect(() => {
    if (!guild) return;
    if (!guild.id) return;
    if (refreshGuildDatas) {
      setBatchGuildDatas((previous) => {
        const next = { ...previous };
        delete next[guild!.id];
        return next;
      });
      setRefreshGuildDatas(false);
      return;
    }
    if (guild.id !== lastLoadedGuildId) {
      setGuildDatas({});
      setSettings({});
    }

    if (batchGuildDatas[guild.id]) {
      const serverData = batchGuildDatas[guild.id];
      setGuildDatas(serverData);
      if (serverData.settings) setSettings(serverData.settings);
      setLastLoadedGuildId(guild.id);
    } else if (!isBatchPending) {
      let cancelled = false;
      platformApi<{ result?: boolean; settings?: GuildSettings } & GuildData>(
        "get_server_data",
        {
          guildId: guild.id,
        },
      )
        .then((res) => {
          if (cancelled) return;
          if (res.result) {
            setGuildDatas(res);
            if (res.settings) setSettings(res.settings);
            setLastLoadedGuildId(guild.id);
          } else {
            setGuildDatas({});
            setSettings({});
            notify.error(
              tt("notifications.serverDataErrorTitle"),
              tt("notifications.serverDataErrorDesc"),
              { duration: 8000 },
            );
          }
        })
        .catch(() => {
          if (cancelled) return;
          setGuildDatas({});
          setSettings({});
          notify.error(
            tt("notifications.serverDataErrorTitle"),
            tt("notifications.serverDataErrorDesc"),
            { duration: 8000 },
          );
        });

      return () => {
        cancelled = true;
      };
    }
  }, [
    guild,
    paymentProgress,
    refreshGuildDatas,
    batchGuildDatas,
    isBatchPending,
    platform,
  ]);

  const backgroundImage = platform.getGuildBackgroundUrl(guild);

  useEffect(() => {
    setNavOpen(false);
    setShowSupportModal(false);
  }, [guildId]);

  const createGroupButton = guildDatas.bot ? (
    <button
      onClick={() => {
        if (isAtGroupLimit) {
          setShowGroupLimitModal(true);
          return;
        }
        const currentGuildId = guild?.id || guildId;
        const currentGuildIcon = guild?.icon ?? "";
        renderWithRoot(
          <CreateGroupMenu
            guildId={guildId}
            ownedGroupsCount={ownedGroupsCount}
            oraxPlus={oraxPlus}
            platform={platform}
            onGroupLimitReached={() => setShowGroupLimitModal(true)}
            setRefreshGuildDatas={setRefreshGuildDatas}
            onGroupCreated={(groupId, groupName) => {
              const params = new URLSearchParams({
                guild: currentGuildId,
                icon: currentGuildIcon,
                groupName,
              });
              router.push(
                `/dashboard/${platform.slug}/ownedgroup/${groupId}?${params.toString()}`,
              );
            }}
          />,
          document.getElementById("menu"),
        );
      }}
      className={styles.createGroupButton}
    >
      {tt("nav.createGroup")}
      <svg
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 01-1.161.886l-.143.048a1.107 1.107 0 00-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 01-1.652.928l-.679-.906a1.125 1.125 0 00-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 00-8.862 12.872M12.75 3.031a9 9 0 016.69 14.036m0 0l-.177-.529A2.25 2.25 0 0017.128 15H16.5l-.324-.324a1.453 1.453 0 00-2.328.377l-.036.073a1.586 1.586 0 01-.982.816l-.99.282c-.55.157-.894.702-.8 1.267l.073.438c.08.474.49.821.97.821.846 0 1.598.542 1.865 1.345l.215.643m5.276-3.67a9.012 9.012 0 01-5.276 3.67m0 0a9 9 0 01-10.275-4.835M15.75 9c0 .896-.393 1.7-1.016 2.25"
        />
      </svg>
    </button>
  ) : null;

  const hasOwnedGroups = Boolean(
    guildDatas.ownedGroups && guildDatas.ownedGroups.length > 0,
  );

  const hasPaidAction = Boolean(showMonthlyButton || showLifetimeButton);

  const bannerWordRows = [...ORAX_THANK_YOU_ROWS, ...ORAX_THANK_YOU_ROWS];

  const offerRef = useRef<HTMLElement>(null);
  const shownOffer = useRef<string>();
  const offerKey = `${platform.slug}:${guild.id}`;
  const offerReady = !loading && guildDatas.bot && hasPaidAction && guild.id === lastLoadedGuildId;

  useEffect(() => {
    const banner = offerRef.current;
    if (!offerReady || !banner || shownOffer.current === offerKey) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || entry.intersectionRatio <= 0 || document.hidden) return;
      if (shownOffer.current === offerKey || !banner.isConnected) return;
      shownOffer.current = offerKey;
      void trackOraxPlusDashboard({ event: "offer_shown" }, platform);
      observer.disconnect();
    }, { threshold: 0.01 });
    function observeVisibleTab() {
      observer.disconnect();
      if (!document.hidden && shownOffer.current !== offerKey) observer.observe(banner!);
    }
    observeVisibleTab();
    document.addEventListener("visibilitychange", observeVisibleTab);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", observeVisibleTab);
    };
  }, [offerReady, offerKey, platform, hasOwnedGroups]);

  const oraxPlusPanel = (
    <section ref={offerRef} className={styles.oraxPlusBanner}>
      <div className={styles.oraxPlusBannerWords} aria-hidden="true">
        {bannerWordRows.map((row, index) => (
          <span key={index} className={styles.oraxPlusBannerWordRow}>
            {row}
          </span>
        ))}
      </div>

      <div className={styles.oraxPlusBannerMain}>
        <div className={styles.oraxPlusBannerLogoWrap} aria-hidden="true">
          <img
            src="/logoshadow.webp"
            alt=""
            className={styles.oraxPlusBannerLogo}
            width={64}
            height={64}
          />
        </div>

        <div className={styles.oraxPlusBannerText}>
          <h2>
            {isPaidSupporter
              ? tt("oraxPlus.supporterTitle")
              : tt("oraxPlus.supportTitle")}
          </h2>
          <p className={styles.oraxPlusBannerSubtitle}>
            {isPaidSupporter
              ? tt("oraxPlus.supporterActiveDesc")
              : oraxPlus?.active
                ? tt("oraxPlus.activeDesc")
                : tt("oraxPlus.bannerFreeSubtitle")}
          </p>
          {votePlanExpiresIn && (
            <p className={styles.planRenewalNote}>
              {tt("oraxPlus.voteExpiresIn", { time: votePlanExpiresIn })}
            </p>
          )}
          {battleRewardExpiresIn && (
            <p className={styles.planRenewalNote}>
              {tt("oraxPlus.battleRewardExpiresIn", {
                time: battleRewardExpiresIn,
              })}
            </p>
          )}
        </div>
      </div>

      <div className={styles.oraxPlusBannerActions}>
        {hasPaidAction ? (
          <>
            <button
              type="button"
              className={styles.supportTriggerButton}
              onClick={() => {
                setShowSupportModal(true);
                void trackOraxPlusDashboard({
                  event: "modal_opened",
                  plan: showMonthlyButton ? "monthly" : "lifetime",
                }, platform);
              }}
            >
              <StarIcon className={styles.supportTriggerIcon} />
              <span className={styles.supportTriggerLabel}>
                {showMonthlyButton
                  ? tt("oraxPlus.bannerCtaLabel")
                  : tt("oraxPlus.bannerCtaLifetimeLabel")}
              </span>
              <span
                className={styles.supportTriggerDivider}
                aria-hidden="true"
              />
              <span className={styles.supportTriggerPrice}>
                {tt("oraxPlus.bannerFromPrice", {
                  price: showMonthlyButton ? pricing.monthly : pricing.lifetime,
                })}
              </span>
              <span className={styles.supportTriggerArrow} aria-hidden="true">
                →
              </span>
            </button>
            {votePlanExpiresIn && showVoteButton && voteLabelText && (
              <button
                type="button"
                className={styles.bannerVoteLink}
                onClick={() => startOraxPlusVote()}
              >
                {voteLabelText}
              </button>
            )}
          </>
        ) : (
          <div className={styles.planStatsInline}>
            <span>
              <strong>
                {ownedGroupsCount}/{groupLimit}
              </strong>{" "}
              {tt("oraxPlus.ownedGroups")}
            </span>
            <span>
              <strong>{channelLimit}</strong> {tt("oraxPlus.channelsPerGroup")}
            </span>
          </div>
        )}
      </div>
    </section>
  );

  const groupsSection = (
    <ErrorBoundary>
      {hasOwnedGroups ? (
        <section className={styles.groupContainer}>
          <div className={styles.groupHeader}>
            <h2>📺 {tt("groups.ownedTitle")}</h2>
            {createGroupButton}
          </div>
          <div className="line wrap gap-1">
            {guildDatas.ownedGroups?.map((group) => (
              <Link
                key={"ownedGroup_" + group.id}
                href={`/dashboard/${platform.slug}/ownedgroup/${group.id}?guild=${guild.id}&icon=${guild.icon}&groupName=${group.name}`}
              >
                <div className={styles.group}>{group.name}</div>
              </Link>
            ))}
          </div>
        </section>
      ) : (
        <section className={styles.emptyGroupContainer}>
          <h2>
            {tt("groups.emptyTitle")} {tt("groups.emptyDescPrefix")}
            <Link className="underline" href="/explore">
              {tt("groups.emptyDescLink")}
            </Link>
            {tt("groups.emptyDescSuffix")}
          </h2>
          {createGroupButton}
        </section>
      )}
    </ErrorBoundary>
  );

  return (
    <LanguageProvider lang={lang}>
      {activeUser && <UserMenu user={activeUser} platform={platform} />}
      <div
        style={{
          backgroundImage: backgroundImage
            ? `url('${backgroundImage}')`
            : undefined,
        }}
        className={styles.background}
      />
      <button
        type="button"
        className={styles.burger}
        onClick={() => setNavOpen((v) => !v)}
        aria-label="Toggle servers menu"
        aria-expanded={navOpen}
      >
        <span />
        <span />
        <span />
      </button>
      {navOpen && (
        <div
          className={styles.navOverlay}
          onClick={() => setNavOpen(false)}
          aria-hidden="true"
        />
      )}
      <nav
        className={[styles.navbar, navOpen ? styles.navbarOpen : null]
          .filter(Boolean)
          .join(" ")}
      >
        {activeGuilds.length > 0
          ? activeGuilds
              .sort((a, b) => {
                const aHasBot = batchGuildDatas[a.id]?.bot ? 1 : 0;
                const bHasBot = batchGuildDatas[b.id]?.bot ? 1 : 0;
                return bHasBot - aHasBot;
              })
              .map((g) =>
                platform.isAdmin(g) ? (
                  <Link
                    key={"nav_guild_" + g.id}
                    href={`/dashboard/${platform.slug}?guild=${g.id}`}
                    onClick={() => setNavOpen(false)}
                  >
                    <div
                      id={"guild_" + g.id}
                      className={[
                        styles.navGuild,
                        !document.getElementById("guild_" + g.id) && "loading",
                        guild?.id === g.id ? styles.selected : null,
                        (batchGuildDatas[g.id]?.ownedGroups?.length ?? 0) > 0
                          ? styles.hasGroups
                          : null,
                      ].join(" ")}
                    >
                      <GuildIcon
                        className={styles.guildIcon}
                        iconUrl={platform.getGuildIconUrl(g)}
                        name={g.name}
                        onLoad={() => endImgLoading(g.id)}
                      />
                    </div>
                  </Link>
                ) : null,
              )
          : [...Array(3)].map((o, index) => (
              <div key={"nav_guild_" + index} className={styles.navGuild}>
                <div
                  className={[styles.guildIcon, styles.placeHolder].join(" ")}
                />
              </div>
            ))}
      </nav>
      <div className={styles.page}>
        <h1 className={styles.title}>{guild.name}</h1>
        <div className={styles.actionsContainer}>
          <a href={platform.supportUrl} target="_blank" rel="noreferrer">
            <button className={styles.button}>
              {tt("nav.support")}{" "}
              <strong>
                <svg
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.712 4.33a9.027 9.027 0 011.652 1.306c.51.51.944 1.064 1.306 1.652M16.712 4.33l-3.448 4.138m3.448-4.138a9.014 9.014 0 00-9.424 0M19.67 7.288l-4.138 3.448m4.138-3.448a9.014 9.014 0 010 9.424m-4.138-5.976a3.736 3.736 0 00-.88-1.388 3.737 3.737 0 00-1.388-.88m2.268 2.268a3.765 3.765 0 010 2.528m-2.268-4.796a3.765 3.765 0 00-2.528 0m4.796 4.796c-.181.506-.475.982-.88 1.388a3.736 3.736 0 01-1.388.88m2.268-2.268l4.138 3.448m0 0a9.027 9.027 0 01-1.306 1.652c-.51.51-1.064.944-1.652 1.306m0 0l-3.448-4.138m3.448 4.138a9.014 9.014 0 01-9.424 0m5.976-4.138a3.765 3.765 0 01-2.528 0m0 0a3.736 3.736 0 01-1.388-.88 3.737 3.737 0 01-.88-1.388m2.268 2.268L7.288 19.67m0 0a9.024 9.024 0 01-1.652-1.306 9.027 9.027 0 01-1.306-1.652m0 0l4.138-3.448M4.33 16.712a9.014 9.014 0 010-9.424m4.138 5.976a3.765 3.765 0 010-2.528m0 0c.181-.506.475-.982.88-1.388a3.736 3.736 0 011.388-.88m-2.268 2.268L4.33 7.288m6.406 1.18L7.288 4.33m0 0a9.024 9.024 0 00-1.652 1.306A9.025 9.025 0 004.33 7.288"
                  />
                </svg>
              </strong>
            </button>
          </a>
          {guildDatas.bot ? (
            <>
              <Link href="/explore" target="_blank" rel="noreferrer">
                <button className={styles.button}>
                  {tt("nav.exploreGroups")}
                  <strong>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z"
                      />
                    </svg>
                  </strong>
                </button>
              </Link>
            </>
          ) : (
            <button
              onClick={() => {
                const inviteUrl = platform.getInviteUrl(guild.id);
                if (inviteUrl) {
                  window.open(inviteUrl, "_blank", "noopener,noreferrer");
                }
              }}
              className={styles.button}
            >
              {platform.addBotLabel}
              <strong>
                <svg
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </strong>
            </button>
          )}
        </div>
        {guildDatas.bot ? (
          <>
            <br></br>
            {hasOwnedGroups ? (
              <>
                {oraxPlusPanel}
                {groupsSection}
              </>
            ) : (
              <>
                {groupsSection}
                {oraxPlusPanel}
              </>
            )}
            <ErrorBoundary>
              <Settings
                key={"settingsGuild_" + guildId}
                guild={guild}
                guildId={guildId}
                settings={settings}
                setSettings={setSettings}
              />
            </ErrorBoundary>
            <HiddenMenu title={`🚫 ${tt("serviceLimits.title")}`}>
              <section className={styles.section}>
                <p className="hint">{tt("serviceLimits.desc")}</p>
                <div className="line wrap">
                  <p>
                    {tt("serviceLimits.ownedGroupsProgress", {
                      owned: ownedGroupsCount,
                      limit: groupLimit,
                    })}
                  </p>
                  <div className={[styles.progress, "progress"].join(" ")}>
                    <div
                      className="shrinker"
                      style={{
                        width:
                          Math.min((ownedGroupsCount / groupLimit) * 100, 100) +
                          "%",
                      }}
                    />
                  </div>
                </div>
                {guildDatas.ownedGroups?.map((group) => (
                  <div key={"group_" + group.id} className="line wrap">
                    <p>
                      {tt("serviceLimits.channelsProgress", {
                        name: group.name,
                        count: group.linkedChannels.length || 0,
                        limit: channelLimit,
                      })}
                    </p>
                    <div className={[styles.progress, "progress"].join(" ")}>
                      <div
                        className="shrinker"
                        style={{
                          width:
                            (Math.min(
                              (group.linkedChannels.length / channelLimit) *
                                100,
                              100,
                            ) || 0) + "%",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </section>
            </HiddenMenu>
          </>
        ) : null}
        <div id="container" key={guild.id + "_" + paymentProgress}></div>
        <br></br>
      </div>
      {showSupportModal && (
        <OraxPlusSupportModal
          pricing={pricing}
          groupLimit={groupLimit}
          channelLimit={channelLimit}
          isActive={Boolean(oraxPlus?.active)}
          voteLabel={voteLabelText}
          showVoteButton={Boolean(showVoteButton)}
          showMonthlyButton={showMonthlyButton}
          showLifetimeButton={showLifetimeButton}
          onVote={showVoteButton ? () => startOraxPlusVote() : undefined}
          onCheckout={(plan, customAmount) =>
            startOraxPlusCheckout(plan, "dashboard", customAmount)
          }
          onClose={() => setShowSupportModal(false)}
        />
      )}
      {showGroupLimitModal && (
        <OraxPlusPaywallModal
          title={tt("oraxPlus.groupLimitTitle")}
          description={
            <p>
              {voteProvider
                ? tt("oraxPlus.groupLimitDesc", { vote: voteLabelText })
                : tt("oraxPlus.groupLimitDescNoVote").trim()}
            </p>
          }
          origin="group_limit"
          guildId={guildId}
          platform={platform}
          pricing={pricing}
          voteLabel={voteLabelText}
          onVote={() => startOraxPlusVote("group_limit")}
          onCheckout={(plan) => startOraxPlusCheckout(plan, "group_limit")}
          onClose={() => setShowGroupLimitModal(false)}
        />
      )}
      {showOraxPlusApply && purchaseGuild && (
        <OraxPlusApplyModal
          purchaseGuild={purchaseGuild}
          adminGuilds={activeGuilds}
          platform={platform}
          extraSupport={purchaseExtraSupport}
          submitting={applySubmitting}
          onConfirm={handleApplyConfirm}
          onClose={handleApplyClose}
        />
      )}
      {loading && <Loading />}
    </LanguageProvider>
  );
}
