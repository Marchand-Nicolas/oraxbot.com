import type { GetServerSideProps } from "next";
import { useRouter } from "next/router";
import dashboardStyles from "../../../../styles/Dashboard.module.css";
import styles from "../../../../styles/dashboard/OwnedGroup.module.css";
import { useCallback, useEffect, useState } from "react";
import {
  getOraxPlusStatus,
  startOraxPlusCheckout as startCheckout,
  startOraxPlusVote as startVote,
  type OraxPlusOrigin,
} from "../../../../utils/oraxPlus";

import Link from "next/link";
import GroupSettingsTabs, {
  isGroupSettingsTab,
  type GroupSettingsTab,
} from "../../../../components/dashboard/groupSettings/GroupSettingsTabs";
import OverviewTab from "../../../../components/dashboard/groupSettings/tabs/OverviewTab";
import GeneralTab from "../../../../components/dashboard/groupSettings/tabs/GeneralTab";
import ModerationTab from "../../../../components/dashboard/groupSettings/tabs/ModerationTab";
import FiltersTab from "../../../../components/dashboard/groupSettings/tabs/FiltersTab";
import ExploreTab from "../../../../components/dashboard/groupSettings/tabs/ExploreTab";
import AdvancedTab from "../../../../components/dashboard/groupSettings/tabs/AdvancedTab";
import Skeleton from "../../../../components/ui/skeleton";
import type { LinkedChannel, OraxPlusStatus } from "../../../../types";
import {
  setActiveTokenCookie,
  setAuthRedirectTarget,
} from "../../../../utils/apiClient";
import { getPlatform } from "../../../../utils/platforms";
import { getPlatformToken, fetchPlatformUser, clearPlatformToken } from "../../../../utils/platforms/oauth";
import { platformApi } from "../../../../utils/platformApi";
import { t } from "../../../../utils/i18n";
import {
  LanguageProvider,
  useBrowserLanguage,
} from "../../../../hooks/useLanguage";
import {
  GroupSettingsProvider,
  useGroupSettings,
} from "../../../../hooks/useGroupSettings";
import { useOraxPlusVotePolling } from "../../../../hooks/useOraxPlusVotePolling";
import {
  getOraxPlusPricing,
  getPricingRegion,
  type PricingRegion,
} from "../../../../utils/pricing";

interface OwnedGroupProps {
  pricingRegion: PricingRegion;
}

function SettingsMetaSync({
  shouldBlockTranslation,
  onFiltersCountChange,
}: {
  shouldBlockTranslation: boolean;
  onFiltersCountChange: (count: number) => void;
}) {
  const { settings, saveSetting } = useGroupSettings();

  useEffect(() => {
    if (shouldBlockTranslation && settings.translation) {
      saveSetting("translation", false);
    }
  }, [shouldBlockTranslation, settings.translation, saveSetting]);

  useEffect(() => {
    if (shouldBlockTranslation && settings.imageModeration) {
      saveSetting("imageModeration", false);
    }
  }, [shouldBlockTranslation, settings.imageModeration, saveSetting]);

  useEffect(() => {
    if (!settings.filterRules) {
      onFiltersCountChange(0);
      return;
    }
    try {
      const parsed = JSON.parse(String(settings.filterRules));
      onFiltersCountChange(Array.isArray(parsed) ? parsed.length : 0);
    } catch {
      onFiltersCountChange(0);
    }
  }, [settings.filterRules, onFiltersCountChange]);

  return null;
}

export const getServerSideProps: GetServerSideProps<OwnedGroupProps> = async ({
  req,
}) => ({
  props: {
    pricingRegion: getPricingRegion(req.headers["x-vercel-ip-country"]),
  },
});

function loginUrl() {
  const target = window.location.pathname + window.location.search;
  return `/login?redirect=${encodeURIComponent(target)}`;
}

export default function OwnedGroup(props: OwnedGroupProps) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!router.isReady) return;
    const slug = router.query.platform;
    const platform = typeof slug === "string" && getPlatform(slug);
    if (!platform) return window.location.replace("/dashboard");
    const ticket = window.location.hash.startsWith("#ticket=") ? window.location.hash : "";
    if (ticket || !getPlatformToken(platform)) {
      window.location.replace(loginUrl() + ticket);
      return;
    }
    setReady(true);
  }, [router.isReady, router.query.platform]);
  return ready ? <GroupPage {...props} /> : null;
}

function GroupPage({ pricingRegion }: OwnedGroupProps) {
  const router = useRouter();
  const { groupId, platform: platformSlug } = router.query;
  const platform =
    typeof platformSlug === "string" ? getPlatform(platformSlug) : undefined;
  const [link, setLink] = useState("");
  const [channels, setChannels] = useState<LinkedChannel[]>([]);
  const [oraxPlus, setOraxPlus] = useState<OraxPlusStatus | undefined>();
  const [loading, setLoading] = useState(true);
  const lang = useBrowserLanguage();
  const [copied, setCopied] = useState(false);
  const initialTab: GroupSettingsTab = isGroupSettingsTab(router.query.tab)
    ? router.query.tab
    : "overview";
  const [activeTab, setActiveTab] = useState<GroupSettingsTab>(initialTab);
  const [visitedTabs, setVisitedTabs] = useState<Set<GroupSettingsTab>>(
    () => new Set([initialTab]),
  );
  const [filtersCount, setFiltersCount] = useState<number>(0);
  const [resolvedGroupName, setResolvedGroupName] = useState<string | null>(
    null,
  );

  const params = new URLSearchParams(router.asPath.split("?")[1]);
  const guildId = params.get("guild") ?? undefined;
  const guildIcon = params.get("icon");
  const groupName = params.get("groupName") || resolvedGroupName;
  const pricing = getOraxPlusPricing(pricingRegion, lang);

  // Sync active tab with the `tab` query parameter (supports reload & browser back/forward).
  useEffect(() => {
    if (!router.isReady) return;
    const tabParam = router.query.tab;
    const resolvedTab: GroupSettingsTab = isGroupSettingsTab(tabParam)
      ? tabParam
      : "overview";
    setActiveTab(resolvedTab);
    setVisitedTabs((prev) => {
      if (prev.has(resolvedTab)) return prev;
      const next = new Set(prev);
      next.add(resolvedTab);
      return next;
    });
  }, [router.isReady, router.query.tab]);

  const handleTabChange = useCallback(
    (tab: GroupSettingsTab) => {
      setActiveTab(tab);
      setVisitedTabs((prev) => {
        if (prev.has(tab)) return prev;
        const next = new Set(prev);
        next.add(tab);
        return next;
      });

      const nextQuery = { ...router.query };
      if (tab === "overview") {
        delete nextQuery.tab;
      } else {
        nextQuery.tab = tab;
      }
      router.replace({ pathname: router.pathname, query: nextQuery }, undefined, {
        shallow: true,
      });
    },
    [router],
  );

  // Configure the API client to use this platform's session cookie so that
  // any fetch calls made from child components resolve to the right token.
  useEffect(() => {
    if (!platform) return;
    setActiveTokenCookie(platform.cookieName);
    setAuthRedirectTarget(loginUrl());
  }, [platform, router.asPath]);

  const refreshOraxPlusStatus = useCallback(async () => {
    if (!guildId) return undefined;

    const status = await getOraxPlusStatus(guildId);
    if (status) setOraxPlus(status);
    return status;
  }, [guildId]);

  const startOraxPlusCheckout = (
    plan?: "monthly" | "lifetime",
    origin: OraxPlusOrigin = "translation",
  ) => {
    if (!guildId || !platform) return;

    startCheckout(
      guildId,
      `/dashboard/${platform.slug}/ownedgroup/${groupId}`,
      plan,
      undefined,
      { origin },
    );
  };

  const { startPolling: startVotePolling } = useOraxPlusVotePolling({
    guildId,
    oraxPlus,
    refresh: refreshOraxPlusStatus,
  });

  const startOraxPlusVote = async (origin: OraxPlusOrigin = "translation") => {
    if (!guildId || !platform) return;

    const result = await startVote(guildId, platform, origin);
    if (result.activated) refreshOraxPlusStatus();
    if (result.voteOpened) {
      startVotePolling(oraxPlus?.entitlement?.expiresAt || null);
    }
  };

  useEffect(() => {
    if (groupId && platform) {
      platformApi<{
        result?: boolean;
        message?: string;
        link?: string;
        channels?: LinkedChannel[];
        oraxPlus?: OraxPlusStatus;
      }>("get_admin_group_data", {
        groupId,
        guildId,
      }).then(async (datas) => {
        if (datas.message === "Unauthorized") {
          const token = getPlatformToken(platform);
          const user = token && await fetchPlatformUser(platform, token).catch(() => null);
          if (user && user.id) {
            window.location.replace(`/dashboard/${platform.slug}`);
          } else {
            clearPlatformToken(platform);
            window.location.replace(loginUrl());
          }
          return;
        }
        if (datas.result) {
          setLink(
            (process.env.NEXT_PUBLIC_WEBSITE_URL || "") +
              "/join/" +
              datas.link,
          );
          setChannels(datas.channels || []);
          setOraxPlus(datas.oraxPlus);
          setLoading(false);
        }
      });
    }
  }, [groupId, guildId, platform]);

  useEffect(() => {
    if (!guildId) return;

    refreshOraxPlusStatus();
    const intervalId = window.setInterval(refreshOraxPlusStatus, 60000);
    return () => window.clearInterval(intervalId);
  }, [guildId, refreshOraxPlusStatus]);

  const backgroundIconUrl =
    guildIcon && guildIcon !== "null" && platform
      ? platform.getGuildBackgroundUrl({ id: guildId ?? "", icon: guildIcon })
      : null;

  const shouldBlockTranslation = !!oraxPlus && !oraxPlus.active;

  // Shown while either the group data or the shared settings request is in
  // flight on a settings tab.
  const settingsSkeleton = (
    <div className={styles.settingsContainer}>
      <div className={styles.tabSettingsGrid}>
        <Skeleton height="420px" width="100%" />
        <Skeleton height="420px" width="100%" />
      </div>
    </div>
  );

  return (
    <LanguageProvider lang={lang}>
      <div
        style={{
          backgroundImage: backgroundIconUrl
            ? `url('${backgroundIconUrl}')`
            : undefined,
        }}
        className={dashboardStyles.background}
      />
      <div className={styles.page}>
        {/* Header Section */}
        <div className={styles.headerSection}>
          <div className={styles.headerGrid}>
            <div>
              <div className="line">
                <Link
                  href={`/dashboard/${platform?.slug ?? ""}?guild=${guildId ?? ""}`}
                >
                  <svg
                    className={styles.back}
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M11.25 9l-3 3m0 0l3 3m-3-3h7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </Link>
                <h1 className={styles.title}>{groupName}</h1>
              </div>

              {loading ? (
                <Skeleton height="50px" width="100%" />
              ) : (
                <div className={styles.inviteLinkSection}>
                  <div className={styles.inviteLinkRow}>
                    <p style={{ margin: 0, fontWeight: "600" }}>
                      {t("groups.inviteLink")}
                    </p>
                    <a
                      className={styles.inviteLink}
                      href={link ? link : "#"}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link ? link : t("groups.noInviteLink")}
                    </a>
                    <svg
                      onClick={() => {
                        navigator.clipboard.writeText(link);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className={styles.linkIcon}
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                    >
                      {copied ? (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      ) : (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184"
                        />
                      )}
                    </svg>
                    {copied && (
                      <span style={{ color: "#4ade80", fontWeight: "600" }}>
                        {t("groups.copied")}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {!loading && platform && (
              <button
                onClick={() =>
                  platformApi<{ result?: boolean; link?: string }>(
                    "generate_interserv_group_link",
                    {
                      groupId: Number(groupId),
                      guildId,
                    },
                  ).then((datas) => {
                    if (datas.result) {
                      setLink(
                        (process.env.NEXT_PUBLIC_WEBSITE_URL || "") +
                          "/join/" +
                          datas.link,
                      );
                    }
                  })
                }
                className={styles.regenerateInviteLink}
              >
                {t("groups.regenerateInvite")}
              </button>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <GroupSettingsTabs
          activeTab={activeTab}
          onChange={handleTabChange}
          channelsCount={!loading ? channels.length : undefined}
          filtersCount={filtersCount}
        />

        {/* Overview Tab (Channels + Activity) */}
        {visitedTabs.has("overview") && (
          <div
            id="group-tabpanel-overview"
            role="tabpanel"
            aria-labelledby="group-tab-overview"
            hidden={activeTab !== "overview"}
            className={
              activeTab === "overview" ? styles.tabPanel : styles.tabPanelHidden
            }
          >
            <OverviewTab
              loading={loading}
              channels={channels}
              setChannels={setChannels}
              groupId={groupId}
              guildId={guildId}
              guildIcon={guildIcon}
            />
          </div>
        )}

        {/* Explore Tab (Public listing settings) */}
        {visitedTabs.has("explore") && (
          <div
            id="group-tabpanel-explore"
            role="tabpanel"
            aria-labelledby="group-tab-explore"
            hidden={activeTab !== "explore"}
            className={
              activeTab === "explore" ? styles.tabPanel : styles.tabPanelHidden
            }
          >
            <ExploreTab
              groupId={groupId}
              guildId={guildId}
              platform={platform}
              onGroupNameResolved={setResolvedGroupName}
            />
          </div>
        )}

        {/* Settings Tabs: one shared request feeds every settings field. */}
        <GroupSettingsProvider
          groupId={groupId}
          guildId={guildId}
          fallback={
            activeTab !== "overview" && activeTab !== "explore"
              ? settingsSkeleton
              : null
          }
        >
          <SettingsMetaSync
            shouldBlockTranslation={shouldBlockTranslation}
            onFiltersCountChange={setFiltersCount}
          />

          {loading ? (
            activeTab !== "overview" && activeTab !== "explore" ? (
              settingsSkeleton
            ) : null
          ) : (
            <>
              {visitedTabs.has("general") && (
                <div
                  id="group-tabpanel-general"
                  role="tabpanel"
                  aria-labelledby="group-tab-general"
                  hidden={activeTab !== "general"}
                  className={
                    activeTab === "general"
                      ? styles.tabPanel
                      : styles.tabPanelHidden
                  }
                >
                  <GeneralTab
                    oraxPlus={oraxPlus}
                    onRefreshOraxPlus={refreshOraxPlusStatus}
                    onStartOraxPlusVote={startOraxPlusVote}
                    onStartOraxPlusCheckout={startOraxPlusCheckout}
                    pricing={pricing}
                  />
                </div>
              )}

              {visitedTabs.has("moderation") && (
                <div
                  id="group-tabpanel-moderation"
                  role="tabpanel"
                  aria-labelledby="group-tab-moderation"
                  hidden={activeTab !== "moderation"}
                  className={
                    activeTab === "moderation"
                      ? styles.tabPanel
                      : styles.tabPanelHidden
                  }
                >
                  <ModerationTab
                    groupId={groupId}
                    guildId={guildId}
                    oraxPlus={oraxPlus}
                    onRefreshOraxPlus={refreshOraxPlusStatus}
                    onStartOraxPlusVote={() =>
                      startOraxPlusVote("image_moderation")
                    }
                    onStartOraxPlusCheckout={(plan) =>
                      startOraxPlusCheckout(plan, "image_moderation")
                    }
                    pricing={pricing}
                  />
                </div>
              )}

              {visitedTabs.has("filters") && (
                <div
                  id="group-tabpanel-filters"
                  role="tabpanel"
                  aria-labelledby="group-tab-filters"
                  hidden={activeTab !== "filters"}
                  className={
                    activeTab === "filters"
                      ? styles.tabPanel
                      : styles.tabPanelHidden
                  }
                >
                  <FiltersTab />
                </div>
              )}

              {visitedTabs.has("advanced") && (
                <div
                  id="group-tabpanel-advanced"
                  role="tabpanel"
                  aria-labelledby="group-tab-advanced"
                  hidden={activeTab !== "advanced"}
                  className={
                    activeTab === "advanced"
                      ? styles.tabPanel
                      : styles.tabPanelHidden
                  }
                >
                  <AdvancedTab groupId={groupId} guildId={guildId} />
                </div>
              )}
            </>
          )}
        </GroupSettingsProvider>

        <footer className={styles.footer}>
          <a
            href="https://discord.gg/e3pBtbum4A"
            target="_blank"
            rel="noreferrer"
          >
            {t("groups.suggestFeature")}
          </a>
          <span> • </span>
          <a
            href="https://ko-fi.com/nicolasmarchand"
            target="_blank"
            rel="noreferrer"
          >
            {t("nav.tip")}
          </a>
          <span> • </span>
          <a href="https://docs.oraxbot.com" target="_blank" rel="noreferrer">
            {t("groups.docs")}
          </a>
        </footer>
      </div>
    </LanguageProvider>
  );
}
