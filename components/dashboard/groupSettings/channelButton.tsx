import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "../../../styles/dashboard/OwnedGroup.module.css";
import { platformApi } from "../../../utils/platformApi";
import popup from "../../../utils/popup";
import type { LinkedChannel } from "../../../types";
import {
  getPlatform,
  getPlatformByType,
} from "../../../utils/platforms";
import { t } from "../../../utils/i18n";

interface ChannelButtonProps {
  channel: LinkedChannel;
  groupId?: string | string[];
  guildId?: string | string[];
  setChannels: (
    updater: (channels: LinkedChannel[]) => LinkedChannel[],
  ) => void;
  icon?: string | null;
}

const ChannelButton = ({
  channel,
  groupId,
  guildId,
  setChannels,
  icon,
}: ChannelButtonProps) => {
  const router = useRouter();
  const [unlinking, setUnlinking] = useState(false);
  const platformSlug = router.query.platform;
  const dashboardPlatform =
    typeof platformSlug === "string"
      ? getPlatform(platformSlug)
      : undefined;
  const channelPlatform = getPlatformByType(channel.platform);
  const showPlatformLogo =
    channelPlatform &&
    dashboardPlatform &&
    channelPlatform.slug !== dashboardPlatform.slug;
  const available = channel.available !== false;
  const settingsHref = `/dashboard/${dashboardPlatform?.slug}/ownedgroup/channelSettings/${guildId}/${channel.id}?icon=${icon}&groupId=${groupId}`;

  const confirmUnlink = () => {
    if (unlinking) return;
    popup(
      t("groups.unlinkChannelTitle"),
      t("groups.unlinkChannelDesc", {
        channel: channel.name,
        server: channel.guildName || "—",
      }),
      "default",
      {
        close: true,
        buttons: [
          {
            name: t("common.cancel"),
            className: "normal",
          },
          {
            name: t("groups.unlinkChannel"),
            className: "dangerous",
            action: () => {
              setUnlinking(true);
              platformApi("unlink_channel", {
                groupId,
                channelId: channel.id,
                guildId,
                channelPlatform: channel.platform,
              })
                .then(() => {
                  setChannels((channels) =>
                    channels.filter((c) => c.id != channel.id),
                  );
                })
                .finally(() => {
                  setUnlinking(false);
                });
            },
          },
        ],
      },
    );
  };

  return (
    <div
      className={`${styles.channelCard}${!available ? " " + styles.channelCardDisabled : ""}`}
    >
      <div className={styles.channelCardRow}>
        <div
          className={`${styles.channelIconBadge}${!available ? " " + styles.channelIconBadgeDisabled : ""}`}
        >
          {showPlatformLogo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={channelPlatform!.logoPath}
              alt=""
              aria-hidden="true"
              className={styles.channelPlatformLogo}
            />
          ) : (
            <svg
              className={styles.channelIcon}
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.75}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5.25 8.25h15m-16.5 7.5h15m-1.8-13.5l-3.9 19.5m-2.1-19.5l-3.9 19.5"
              />
            </svg>
          )}
        </div>

        <div className={styles.channelMeta}>
          <span className={styles.channelName} title={channel.name}>
            {channel.name}
          </span>
          {channel.guildName && (
            <span className={styles.channelGuildName} title={channel.guildName}>
              {channel.guildName}
            </span>
          )}
        </div>

        <div className={styles.channelActions}>
          <Link
            href={settingsHref}
            className={styles.channelActionButton}
            aria-label={`${t("groups.channelSettingsAria")} — ${channel.name}`}
            title={t("groups.channelSettingsAria")}
          >
            <svg
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.75}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"
              />
            </svg>
          </Link>
          <button
            type="button"
            onClick={confirmUnlink}
            disabled={unlinking}
            className={`${styles.channelActionButton} ${styles.channelUnlinkButton}`}
            aria-label={`${t("groups.unlinkChannelTitle")} — ${channel.name}`}
            title={t("groups.unlinkChannelTitle")}
          >
            <svg
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.75}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
              />
            </svg>
          </button>
        </div>
      </div>

      {!available && (
        <div className={styles.channelUnavailableBanner} role="status">
          <svg
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.75}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
            />
          </svg>
          <span>{t("groups.botMissingTooltip")}</span>
        </div>
      )}
    </div>
  );
};

export default ChannelButton;
