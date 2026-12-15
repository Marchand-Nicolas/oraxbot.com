import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import dashboardStyles from "../../../../styles/Dashboard.module.css";
import styles from "../../../../styles/dashboard/OwnedGroup.module.css";
import type { LinkedChannel } from "../../../../types";
import { t } from "../../../../utils/i18n";
import Skeleton from "../../../ui/skeleton";
import ActivityGraph from "../activityGraph";
import ChannelButton from "../channelButton";

interface OverviewTabProps {
  loading: boolean;
  channels: LinkedChannel[];
  setChannels: Dispatch<SetStateAction<LinkedChannel[]>>;
  groupId?: string | string[];
  guildId?: string;
  guildIcon?: string | null;
}

const OverviewTab = ({
  loading,
  channels,
  setChannels,
  groupId,
  guildId,
  guildIcon,
}: OverviewTabProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChannels = useMemo(() => {
    if (!normalizedQuery) return channels;
    return channels.filter(
      (channel) =>
        channel.name.toLowerCase().includes(normalizedQuery) ||
        (channel.guildName || "").toLowerCase().includes(normalizedQuery),
    );
  }, [channels, normalizedQuery]);

  const showSearch = !loading && channels.length > 5;

  return (
    <>
      {channels.length > 0 || loading ? (
        <div className={styles.channelsSection}>
          <div className={styles.channelsHeader}>
            <div className={styles.channelsTitleGroup}>
              <h2 className={styles.channelsTitle}>
                {t("groups.linkedChannels")}
              </h2>
              {!loading && (
                <span className={styles.channelsCountBadge}>
                  {normalizedQuery
                    ? `${filteredChannels.length} / ${channels.length}`
                    : channels.length}
                </span>
              )}
            </div>

            {showSearch && (
              <div className={styles.channelsSearchWrapper}>
                <svg
                  className={styles.channelsSearchIcon}
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.75}
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("groups.searchChannelsPlaceholder")}
                  aria-label={t("groups.searchChannelsPlaceholder")}
                  className={styles.channelsSearchInput}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className={styles.channelsSearchClear}
                    aria-label={t("groups.clearSearch")}
                  >
                    <svg
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                )}
              </div>
            )}
          </div>

          {loading ? (
            <div className={styles.channelsGrid}>
              {Array.from({ length: 6 }).map((_, index) => (
                <Skeleton
                  key={"skeleton_" + index}
                  height="64px"
                  width="100%"
                />
              ))}
            </div>
          ) : filteredChannels.length === 0 ? (
            <div className={styles.channelsEmptySearch}>
              {t("groups.noChannelsMatch")}
            </div>
          ) : (
            <div className={styles.channelsGrid}>
              {filteredChannels.map((channel) => (
                <ChannelButton
                  key={channel.id}
                  channel={channel}
                  groupId={groupId}
                  guildId={guildId}
                  setChannels={setChannels}
                  icon={guildIcon ?? undefined}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className={styles.channelsSection}>
          <div
            className={dashboardStyles.emptyGroupContainer}
            style={{ textAlign: "center", padding: "40px" }}
          >
            <h2 style={{ color: "#ffffff", marginBottom: "16px" }}>
              {t("groups.noChannelsTitle")}
            </h2>
            <p style={{ color: "#cccccc", margin: 0 }}>
              {t("groups.noChannelsDesc")}
            </p>
          </div>
        </div>
      )}

      <div className={styles.activitySection}>
        <ActivityGraph />
      </div>
    </>
  );
};

export default OverviewTab;
