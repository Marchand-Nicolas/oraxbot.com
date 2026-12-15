import type { GetServerSideProps } from "next";
import Head from "next/head";
import { useEffect, useMemo, useState } from "react";
import styles from "../../styles/Join.module.css";
import dashboardStyles from "../../styles/Dashboard.module.css";
import { useRouter } from "next/router";
import config from "../../utils/config.json";
import popup from "../../utils/popup";
import OraxPlusPaywallModal from "../../components/ui/OraxPlusPaywallModal";
import SearchableList from "../../components/ui/SearchableList";
import BackLink from "../../components/ui/BackLink";
import UserMenu from "../../components/dashboard/UserMenu";
import ChannelIcon from "../../components/ui/icons/ChannelIcon";
import GuildIcon from "../../components/GuildIcon";
import {
  openTopggVote,
  startOraxPlusCheckout,
  startOraxPlusVote,
  trackOraxPlusEvent,
} from "../../utils/oraxPlus";
import type { Channel, GuildData } from "../../types";
import {
  SITE_LOGO_URL,
  SITE_NAME,
  SITE_URL,
  createTranslator,
  getVoteLabel,
  setGlobalLanguage,
  type LanguageCode,
  type TranslateFn,
} from "../../utils/i18n";
import {
  LANGUAGE_COOKIE,
  resolveLanguage,
} from "../../utils/i18n/detect";
import {
  getOraxPlusPricing,
  getPricingRegion,
  type PricingRegion,
} from "../../utils/pricing";
import {
  getPlatform,
  platformList,
  type PlatformConfig,
} from "../../utils/platforms";
import { getPlatformToken } from "../../utils/platforms/oauth";
import { platformApi } from "../../utils/platformApi";
import { usePlatformAuth } from "../../hooks/usePlatformAuth";

interface ChannelLimitData {
  current: number;
  limit: number;
  maxLimit: number;
  groupOwnerId: string;
}

interface JoinGroupProps {
  pricingRegion: PricingRegion;
  preview: JoinGroupPreview;
  inviteLinkId: string | null;
  lang: LanguageCode;
}

interface JoinGroupPreview {
  found: boolean;
  name: string | null;
  description: string | null;
  imageUrl: string | null;
  serverCount: number;
  messageCount: number;
}

const EMPTY_PREVIEW: JoinGroupPreview = {
  found: false,
  name: null,
  description: null,
  imageUrl: null,
  serverCount: 0,
  messageCount: 0,
};

function toMetaText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed.length <= maxLength) return trimmed;
  return `${trimmed.slice(0, maxLength - 1).trimEnd()}…`;
}

function toMetaCount(value: unknown): number {
  const count = Number(value);
  return Number.isFinite(count) && count > 0 ? Math.floor(count) : 0;
}

async function fetchJoinPreview(
  linkId: string | null,
): Promise<JoinGroupPreview> {
  if (!linkId) return EMPTY_PREVIEW;
  try {
    const response = await fetch(`${config.apiV2}preview_group`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId }),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return EMPTY_PREVIEW;
    const data = (await response.json()) as Record<string, unknown>;
    if (!data || data.result === false) return EMPTY_PREVIEW;
    const name = toMetaText(data.name, 100);
    if (!name) return EMPTY_PREVIEW;
    return {
      found: true,
      name,
      description: toMetaText(data.description, 300),
      imageUrl: toMetaText(data.image_url, 512),
      serverCount: toMetaCount(data.server_count),
      messageCount: toMetaCount(data.message_count),
    };
  } catch {
    return EMPTY_PREVIEW;
  }
}

const COUNT_LOCALES: Record<LanguageCode, string> = {
  en: "en-US",
  fr: "fr-FR",
  es: "es-ES",
};

function formatCount(count: number, lang: LanguageCode): string {
  return count.toLocaleString(COUNT_LOCALES[lang]);
}

const DISCORD_EMBED_ACCENT_COLOR = 0x5865f2;
const DISCORD_COMPONENT_EMBED_MAX_BYTES = 3000;

interface JoinMeta {
  url: string;
  title: string;
  description: string;
  stats: string[];
  image: string;
  imageAlt: string;
}

function toValidHttpUrl(value: string | null): string | null {
  if (!value || value.length > 2048) return null;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? value
      : null;
  } catch {
    return null;
  }
}

function serializeInlineJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function buildJoinMeta(
  preview: JoinGroupPreview,
  linkId: string | null,
  lang: LanguageCode,
  t: TranslateFn,
): JoinMeta {
  const url = linkId
    ? `${SITE_URL}/join/${encodeURIComponent(linkId)}`
    : `${SITE_URL}/join`;
  const name = preview.name;

  const title = name
    ? t("join.metaTitleNamed", { name, site: SITE_NAME })
    : t("join.metaTitleGeneric", { site: SITE_NAME });

  const stats: string[] = [];
  if (preview.serverCount > 0) {
    const count = formatCount(preview.serverCount, lang);
    stats.push(
      preview.serverCount === 1
        ? t("join.metaServerConnected", { count })
        : t("join.metaServersConnected", { count }),
    );
  }
  if (preview.messageCount > 0) {
    stats.push(
      t("join.metaMessagesSynced", {
        count: formatCount(preview.messageCount, lang),
      }),
    );
  }

  const description = preview.description
    ? preview.description
    : name
      ? stats.length
        ? t("join.metaDescriptionNamedStats", {
            name,
            stats: stats.join(", "),
          })
        : t("join.metaDescriptionNamed", { name })
      : t("join.metaDescriptionGeneric");

  return {
    url,
    title,
    description,
    stats,
    image: preview.imageUrl || SITE_LOGO_URL,
    imageAlt: name
      ? t("join.imageAltNamed", { name, site: SITE_NAME })
      : SITE_NAME,
  };
}

function buildDiscordComponentEmbed(
  preview: JoinGroupPreview,
  meta: JoinMeta,
  t: TranslateFn,
): string | null {
  const cleanTitle = meta.title.replace(/\s+/g, " ").trim();
  const textLines = [`-# ${SITE_NAME}`, `### ${cleanTitle}`, meta.description];
  if (preview.description && meta.stats.length > 0) {
    textLines.push(`-# ${meta.stats.join(" · ")}`);
  }

  const actionRow = {
    type: 1,
    components: [
      {
        type: 2,
        style: 5,
        label: t("join.metaAcceptInvite"),
        url: meta.url,
      },
    ],
  };

  const bannerUrl = toValidHttpUrl(preview.imageUrl);
  const components = bannerUrl
    ? [
        {
          type: 10,
          content: textLines.join("\n"),
        },
        {
          type: 12,
          items: [
            {
              media: { url: bannerUrl },
              description: meta.imageAlt,
            },
          ],
        },
        actionRow,
      ]
    : [
        {
          type: 9,
          components: [
            {
              type: 10,
              content: textLines.join("\n"),
            },
          ],
          accessory: {
            type: 11,
            media: { url: SITE_LOGO_URL },
            description: meta.imageAlt,
          },
        },
        actionRow,
      ];

  const serialized = serializeInlineJson({
    component: {
      type: 17,
      accent_color: DISCORD_EMBED_ACCENT_COLOR,
      components,
    },
  });

  if (
    new TextEncoder().encode(serialized).length >
    DISCORD_COMPONENT_EMBED_MAX_BYTES
  ) {
    return null;
  }

  return serialized;
}

export const getServerSideProps: GetServerSideProps<JoinGroupProps> = async ({
  req,
  params,
}) => {
  const inviteLinkId =
    typeof params?.linkId === "string" ? params.linkId : null;
  const preview = await fetchJoinPreview(inviteLinkId);
  const lang = resolveLanguage(
    req.cookies[LANGUAGE_COOKIE],
    req.headers["accept-language"],
  );

  return {
    props: {
      pricingRegion: getPricingRegion(req.headers["x-vercel-ip-country"]),
      preview,
      inviteLinkId,
      lang,
    },
  };
};

export default function JoinGroup({
  pricingRegion,
  preview,
  inviteLinkId,
  lang,
}: JoinGroupProps) {
  const router = useRouter();
  const t = createTranslator(lang);
  setGlobalLanguage(lang);
  const pricing = getOraxPlusPricing(pricingRegion, lang);
  const meta = buildJoinMeta(preview, inviteLinkId, lang, t);
  const discordComponentEmbed = buildDiscordComponentEmbed(preview, meta, t);
  const [platformSlug, setPlatformSlug] = useState<string | null>(null);
  const [botPresenceByGuild, setBotPresenceByGuild] = useState<
    Record<string, boolean>
  >({});
  const [loadingChannels, setLoadingChannels] = useState(false);
  const [group, setGroup] = useState<Record<string, unknown>>(() =>
    preview.found ? { result: true, name: preview.name } : {},
  );
  const [channels, setChannels] = useState<{ result?: Channel[] }>({});
  const [joiningChannelId, setJoiningChannelId] = useState<string | null>(
    null,
  );
  const [showChannelLimitModal, setShowChannelLimitModal] = useState(false);
  const [channelLimitData, setChannelLimitData] =
    useState<ChannelLimitData | null>(null);

  const { linkId } = router.query;
  const groupLinkId = typeof linkId === "string" ? linkId : undefined;
  const guildId =
    typeof router.query.guild === "string" ? router.query.guild : "";

  const platform = platformSlug ? getPlatform(platformSlug) : undefined;
  const voteProvider = platform?.vote?.provider || "topgg";
  const voteLabelText = getVoteLabel(lang, voteProvider);

  const {
    user,
    guilds,
    loading: loadingGuilds,
    loggedIn,
    reload: reloadAuth,
  } = usePlatformAuth(platform, { redirectOnUnauthenticated: false });

  const adminGuilds = useMemo(
    () => (platform ? guilds.filter((g) => platform.isAdmin(g)) : []),
    [guilds, platform],
  );

  const adminGuildIdsKey = useMemo(
    () => adminGuilds.map((g) => g.id).join(","),
    [adminGuilds],
  );

  const sortedAdminGuilds = useMemo(() => {
    if (Object.keys(botPresenceByGuild).length === 0) return adminGuilds;
    return [...adminGuilds].sort((a, b) => {
      const aHasBot = botPresenceByGuild[a.id] ? 1 : 0;
      const bHasBot = botPresenceByGuild[b.id] ? 1 : 0;
      return bHasBot - aHasBot;
    });
  }, [adminGuilds, botPresenceByGuild]);

  const selectedGuild = adminGuilds.find((guild) => guild.id === guildId);

  useEffect(() => {
    if (!router.isReady || !linkId) return;

    // The server already fetched the preview for the embed metadata; reuse it
    // instead of paying for a second identical request after hydration.
    if (preview.found) {
      setGroup({ result: true, name: preview.name });
    } else {
      setGroup({});
      fetch(`${config.apiV2}preview_group`, {
        method: "POST",
        body: JSON.stringify({ linkId }),
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then((res) => res.json())
        .then((res) => {
          setGroup(res);
        });
    }

    // Default to the platform the user just logged in with (?platform=), else
    // the first one they are already logged into, else Discord.
    const requestedPlatform = getPlatform(router.query.platform);
    const activePlatform =
      requestedPlatform && getPlatformToken(requestedPlatform)
        ? requestedPlatform
        : platformList.find((p) => getPlatformToken(p));
    setPlatformSlug((current) => current ?? (activePlatform?.slug || "discord"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.isReady, linkId, preview.found, preview.name]);

  // Back from Stripe after unlocking Orax Plus for the group owner.
  const checkoutResult = router.query.orax_plus;
  useEffect(() => {
    if (!router.isReady) return;
    const result = checkoutResult;
    if (result !== "success" && result !== "cancelled") return;
    if (result === "success") {
      popup(
        t("join.thankYouTitle"),
        t("join.thankYouDescription"),
        "success",
      );
    } else {
      popup(
        t("join.checkoutCancelledTitle"),
        t("join.checkoutCancelledDescription"),
        "warning",
      );
    }
    const query = { ...router.query };
    delete query.orax_plus;
    router.replace({ pathname: router.pathname, query }, undefined, {
      shallow: true,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.isReady, checkoutResult]);

  useEffect(() => {
    setBotPresenceByGuild({});
    if (!platform || !loggedIn || !adminGuildIdsKey) return;

    const controller = new AbortController();
    const guildIds = adminGuildIdsKey.split(",");

    platformApi<{ result?: boolean; servers?: GuildData[] }>(
      "get_servers_data_batch",
      { guildIds },
      { platform, signal: controller.signal },
    )
      .then((res) => {
        if (controller.signal.aborted) return;
        if (res.result && res.servers) {
          const presence: Record<string, boolean> = {};
          for (const server of res.servers) {
            if (typeof server.guildId === "string") {
              presence[server.guildId] = Boolean(server.bot);
            }
          }
          setBotPresenceByGuild(presence);
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error("Error fetching batch server data:", error);
        }
      });

    return () => controller.abort();
  }, [adminGuildIdsKey, loggedIn, platform]);

  useEffect(() => {
    setChannels({});
    if (!platform || !loggedIn || !guildId) {
      setLoadingChannels(false);
      return;
    }

    const controller = new AbortController();
    setLoadingChannels(true);
    fetch(`${config.apiV2}get_guild_channels`, {
      method: "POST",
      body: JSON.stringify({ guildId, platform: platform.slug }),
      headers: {
        "Content-Type": "application/json",
      },
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((res: { result?: Channel[] }) => {
        if (controller.signal.aborted) return;
        setChannels(res);
        setLoadingChannels(false);
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoadingChannels(false);
      });

    return () => controller.abort();
  }, [platform, guildId, loggedIn]);

  function handlePlatformChange(slug: string) {
    if (slug === platformSlug) return;
    setPlatformSlug(slug);
    setChannels({});
    setBotPresenceByGuild({});
    if (guildId) router.replace(`/join/${linkId}`);
  }

  function handleLogin(loginPlatform: PlatformConfig) {
    if (!linkId) return;
    const target = `/join/${linkId}?platform=${loginPlatform.slug}`;
    const sep = loginPlatform.authorizeUrl.includes("?") ? "&" : "?";
    window.location.href = `${loginPlatform.authorizeUrl}${sep}state=${encodeURIComponent(
      target,
    )}`;
  }

  // Same as the site header: switch right away when already logged into the
  // other platform, otherwise go through its login.
  function handleSwitchPlatform(other: PlatformConfig) {
    if (getPlatformToken(other)) handlePlatformChange(other.slug);
    else handleLogin(other);
  }

  // UserMenu has already cleared the token, so fall back to the login view.
  function handleLogout() {
    setChannels({});
    setBotPresenceByGuild({});
    reloadAuth();
    if (guildId) router.replace(`/join/${linkId}`);
  }

  function joinChannel(channel: Channel) {
    if (!platform || joiningChannelId) return;
    const token = getPlatformToken(platform);
    setJoiningChannelId(channel.id);
    fetch(`${config.apiV2}join_group_with_link`, {
      method: "POST",
      body: JSON.stringify({
        linkId,
        guildId,
        channelId: channel.id,
        token,
        platform: platform.slug,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then(
        (res: {
          success?: boolean;
          error?: string;
          errorCode?: string;
          message?: string;
          current?: number;
          limit?: number;
          maxLimit?: number;
          groupOwnerId?: string;
        }) => {
          if (res.errorCode === "channel_limit_reached") {
            setChannelLimitData({
              current: res.current || 0,
              limit: res.limit || 5,
              maxLimit: res.maxLimit || 50,
              groupOwnerId: res.groupOwnerId || "",
            });
            setShowChannelLimitModal(true);
            return;
          }
          if (res.success === false || res.error) {
            popup(
              t("join.errorTitle"),
              res.message || res.error || t("join.errorGeneric"),
              "error",
            );
          } else {
            popup(
              t("join.successTitle"),
              t("join.successDescription"),
              "success",
              {
                action: () =>
                  router.push(
                    `/dashboard/${platform.slug}?guild=${guildId}`,
                  ),
              },
            );
          }
        },
      )
      .catch(() => popup(t("join.errorTitle"), t("join.errorGeneric"), "error"))
      .finally(() => setJoiningChannelId(null));
  }

  const isGroupOwner =
    channelLimitData != null && guildId === channelLimitData.groupOwnerId;

  // Plus always goes to the server that owns the group: its admins pay as
  // usual, anyone else sponsors it through the invite link.
  function startChannelLimitCheckout(plan: "monthly" | "lifetime") {
    if (!channelLimitData || !platform || !groupLinkId) return;
    startOraxPlusCheckout(
      channelLimitData.groupOwnerId,
      `/join/${groupLinkId}`,
      plan,
      platform,
      {
        origin: "channel_limit",
        returnGuildId: guildId,
        sponsorLinkId: isGroupOwner ? undefined : groupLinkId,
      },
    );
  }

  // The vote lets the voter link past the limit for 12 hours (Discord), or
  // unlocks Plus on their server (Fluxerlist).
  function startChannelLimitVote() {
    if (!platform) return;
    if (voteProvider === "fluxerlist") {
      startOraxPlusVote(guildId, platform, "channel_limit");
      return;
    }
    trackOraxPlusEvent(
      "vote_started",
      { origin: "channel_limit", guildId, linkId: groupLinkId },
      platform,
    );
    openTopggVote();
  }

  const groupName = group.name ? (group.name as string) : null;
  const channelDescription = (() => {
    const server = selectedGuild?.name;
    if (server && groupName) {
      return t("join.channelDescriptionOnServerGroup", {
        server,
        group: groupName,
      });
    }
    if (server) {
      return t("join.channelDescriptionOnServerThis", { server });
    }
    if (groupName) {
      return t("join.channelDescriptionGroup", { group: groupName });
    }
    return t("join.channelDescriptionThis");
  })();

  return (
    <>
      <Head>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:url" content={meta.url} />
        <meta property="og:image" content={meta.image} />
        <meta property="og:image:alt" content={meta.imageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={meta.image} />
        {discordComponentEmbed && (
          <script
            id="discord:component-embed"
            type="application/json"
            dangerouslySetInnerHTML={{ __html: discordComponentEmbed }}
          />
        )}
      </Head>
      <div className={dashboardStyles.background} />
      <div className={styles.viewport}>
        <div className={styles.page}>
        <a href="/" target="_blank" rel="noreferrer">
          <button className={styles.helpButton}>
            {t("join.helpButton")}
          </button>
        </a>
        {platform && loggedIn && user && (
          <UserMenu
            user={user}
            platform={platform}
            onSwitchPlatform={handleSwitchPlatform}
            onLogout={handleLogout}
          />
        )}
        {!platform ? null : !loggedIn ? (
          <div className={styles.loginContainer}>
            <h1 className={styles.title}>
              {t("join.invitedTitle", {
                name: group.name ? (group.name as string) : "...",
              })}
            </h1>
            <div className={styles.loginButtons}>
              {platformList.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  className={styles.loginButton}
                  style={{ background: p.brandGradient ?? p.brandColor }}
                  onClick={() => handleLogin(p)}
                >
                  <img
                    src={p.logoPath}
                    alt=""
                    className={styles.loginButtonIcon}
                    width={24}
                    height={24}
                  />
                  <span>{t("join.loginWith", { platform: p.label })}</span>
                </button>
              ))}
            </div>
          </div>
        ) : guildId ? (
          loadingChannels || channels.result ? (
            <div className={styles.channelStep}>
              <div className={styles.channelContent}>
                <BackLink
                  label={t("join.changeServer")}
                  onClick={() => router.push(`/join/${linkId}`)}
                />
                <div className={styles.channelHeader}>
                  {selectedGuild && (
                    <GuildIcon
                      className={styles.channelHeaderIcon}
                      iconUrl={platform.getGuildIconUrl(selectedGuild)}
                      name={selectedGuild.name}
                    />
                  )}
                  <div>
                    <h2>{t("join.selectChannelTitle")}</h2>
                    <p>{channelDescription}</p>
                  </div>
                </div>
                <SearchableList
                  key={`channels-${guildId}`}
                  items={channels.result ?? []}
                  getKey={(channel) => channel.id}
                  getLabel={(channel) => channel.name}
                  renderIcon={(channel) => <ChannelIcon type={channel.type} />}
                  onSelect={joinChannel}
                  loading={loadingChannels}
                  loadingText={t("join.loadingChannels")}
                  pendingKey={joiningChannelId}
                  searchPlaceholder={t("join.searchChannels")}
                  emptyText={t("join.noChannelAvailable")}
                  noResultsText={t("join.noChannelMatches")}
                  clearSearchLabel={t("join.clearSearch")}
                  autoFocus
                />
              </div>
            </div>
          ) : (
            <div className={styles.channelStep}>
              <div className={styles.inviteBotCard}>
                <BackLink
                  label={t("join.changeServer")}
                  onClick={() => router.push(`/join/${linkId}`)}
                />
                {selectedGuild && (
                  <div className={styles.channelHeader}>
                    <GuildIcon
                      className={styles.channelHeaderIcon}
                      iconUrl={platform.getGuildIconUrl(selectedGuild)}
                      name={selectedGuild.name}
                    />
                    <div>
                      <h2>{selectedGuild.name}</h2>
                      <p>{t("join.addBotButton")}</p>
                    </div>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    const inviteUrl = platform.getInviteUrl(guildId);
                    if (inviteUrl) {
                      window.open(inviteUrl, "_blank", "noopener,noreferrer");
                    }
                  }}
                  className={styles.addOraxButton}
                >
                  {t("join.addBotButton")}
                </button>
              </div>
            </div>
          )
        ) : group.hasOwnProperty("error") ? (
          <div className={styles.loginContainer}>
            <h1 className={styles.title}>{t("join.expiredTitle")}</h1>
          </div>
        ) : (
          <div className={styles.channelStep}>
            <div className={styles.channelContent}>
              <div className={styles.serverHeader}>
                <h1 className={styles.serverTitle}>
                  {t("join.invitedTitle", {
                    name: group.name ? (group.name as string) : "...",
                  })}
                </h1>
                <p className={styles.subtitle}>
                  {t("join.selectServerSubtitle")}
                </p>
              </div>
              <SearchableList
                key={`servers-${platform.slug}`}
                items={sortedAdminGuilds}
                getKey={(g) => g.id}
                getLabel={(g) => g.name}
                renderIcon={(g) => (
                  <GuildIcon
                    className={styles.serverListIcon}
                    iconUrl={platform.getGuildIconUrl(g)}
                    name={g.name}
                  />
                )}
                renderBadge={(g) =>
                  botPresenceByGuild[g.id] ? (
                    <span className={styles.botBadge}>
                      {t("join.botInstalledBadge")}
                    </span>
                  ) : null
                }
                onSelect={(g) => router.push(`/join/${linkId}?guild=${g.id}`)}
                loading={loadingGuilds}
                loadingText={t("join.loadingServers")}
                searchPlaceholder={t("join.searchServers")}
                emptyText={t("join.noServerAvailable")}
                noResultsText={t("join.noServerMatches")}
                clearSearchLabel={t("join.clearSearch")}
                autoFocus
              />
            </div>
          </div>
        )}
        </div>
      </div>
      {showChannelLimitModal && channelLimitData && platform && (
        <OraxPlusPaywallModal
          title={t("join.channelLimitTitle")}
          description={
            <div>
              <p>
                {t("join.channelLimitDescription", {
                  current: channelLimitData.current,
                  limit: channelLimitData.limit,
                })}
              </p>

              <div style={{ marginTop: "16px" }}>
                <p style={{ fontWeight: 600, marginBottom: "4px" }}>
                  {voteLabelText}
                </p>
                <p style={{ fontSize: "14px", opacity: 0.8 }}>
                  {t("join.voteDescription")}
                </p>
              </div>

              <div style={{ marginTop: "16px" }}>
                <p style={{ fontWeight: 600, marginBottom: "4px" }}>
                  {isGroupOwner
                    ? t("join.plusTitleOwner")
                    : t("join.plusTitleSponsor")}
                </p>
                {isGroupOwner ? (
                  <p style={{ fontSize: "14px", opacity: 0.8 }}>
                    {t("join.plusDescriptionOwner", {
                      price: pricing.monthly,
                      maxLimit: channelLimitData.maxLimit,
                    })}
                  </p>
                ) : (
                  <p style={{ fontSize: "14px", opacity: 0.8 }}>
                    {t("join.plusDescriptionSponsor", {
                      monthly: pricing.monthly,
                      lifetime: pricing.lifetime,
                      maxLimit: channelLimitData.maxLimit,
                    })}
                  </p>
                )}
              </div>
            </div>
          }
          origin="channel_limit"
          guildId={guildId}
          linkId={groupLinkId}
          platform={platform}
          pricing={pricing}
          voteLabel={voteLabelText}
          onVote={startChannelLimitVote}
          onCheckout={startChannelLimitCheckout}
          checkoutLabels={
            isGroupOwner
              ? {
                  monthly: t("join.checkoutMonthlyOwner", {
                    price: pricing.monthly,
                  }),
                  lifetime: t("join.checkoutLifetimeOwner", {
                    price: pricing.lifetime,
                  }),
                }
              : {
                  monthly: t("join.checkoutMonthlySponsor", {
                    price: pricing.monthly,
                  }),
                  lifetime: t("join.checkoutLifetimeSponsor", {
                    price: pricing.lifetime,
                  }),
                }
          }
          onClose={() => setShowChannelLimitModal(false)}
        />
      )}
    </>
  );
}
