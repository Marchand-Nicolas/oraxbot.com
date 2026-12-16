import { useRef, type KeyboardEvent, type ReactNode } from "react";
import styles from "../../../styles/dashboard/OwnedGroup.module.css";
import { t } from "../../../utils/i18n";
import type { TranslationKey } from "../../../utils/i18n/types";

export type GroupSettingsTab =
  | "overview"
  | "general"
  | "moderation"
  | "filters"
  | "explore"
  | "advanced";

export const GROUP_SETTINGS_TABS: readonly GroupSettingsTab[] = [
  "overview",
  "general",
  "moderation",
  "filters",
  "explore",
  "advanced",
] as const;

export const isGroupSettingsTab = (
  value: unknown,
): value is GroupSettingsTab =>
  typeof value === "string" &&
  (GROUP_SETTINGS_TABS as readonly string[]).includes(value);

interface TabDefinition {
  id: GroupSettingsTab;
  labelKey: TranslationKey;
  icon: ReactNode;
}

const TAB_DEFINITIONS: TabDefinition[] = [
  {
    id: "overview",
    labelKey: "groupSettings.tabOverview",
    icon: (
      <svg
        className={styles.tabIcon}
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.75}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
        />
      </svg>
    ),
  },
  {
    id: "general",
    labelKey: "groupSettings.tabGeneral",
    icon: (
      <svg
        className={styles.tabIcon}
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.75}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
        />
      </svg>
    ),
  },
  {
    id: "moderation",
    labelKey: "groupSettings.tabModeration",
    icon: (
      <svg
        className={styles.tabIcon}
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.75}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
  },
  {
    id: "filters",
    labelKey: "groupSettings.tabFilters",
    icon: (
      <svg
        className={styles.tabIcon}
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.75}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z"
        />
      </svg>
    ),
  },
  {
    id: "explore",
    labelKey: "groupSettings.tabExplore",
    icon: (
      <svg
        className={styles.tabIcon}
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.75}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
        />
      </svg>
    ),
  },
  {
    id: "advanced",
    labelKey: "groupSettings.tabAdvanced",
    icon: (
      <svg
        className={styles.tabIcon}
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.75}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z"
        />
      </svg>
    ),
  },
];

interface GroupSettingsTabsProps {
  activeTab: GroupSettingsTab;
  onChange: (tab: GroupSettingsTab) => void;
  channelsCount?: number;
  filtersCount?: number;
}

const GroupSettingsTabs = ({
  activeTab,
  onChange,
  channelsCount,
  filtersCount,
}: GroupSettingsTabsProps) => {
  const buttonRefs = useRef<Partial<Record<GroupSettingsTab, HTMLButtonElement | null>>>({});

  const focusTab = (tab: GroupSettingsTab) => {
    onChange(tab);
    buttonRefs.current[tab]?.focus();
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const count = TAB_DEFINITIONS.length;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusTab(TAB_DEFINITIONS[(index + 1) % count].id);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusTab(TAB_DEFINITIONS[(index - 1 + count) % count].id);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusTab(TAB_DEFINITIONS[0].id);
    } else if (event.key === "End") {
      event.preventDefault();
      focusTab(TAB_DEFINITIONS[count - 1].id);
    }
  };

  const getBadge = (tabId: GroupSettingsTab): number | undefined => {
    if (tabId === "overview" && typeof channelsCount === "number" && channelsCount > 0) {
      return channelsCount;
    }
    if (tabId === "filters" && typeof filtersCount === "number" && filtersCount > 0) {
      return filtersCount;
    }
    return undefined;
  };

  return (
    <nav className={styles.tabsNav} aria-label={t("groupSettings.tabsAriaLabel")}>
      <div
        className={styles.tabsList}
        role="tablist"
        aria-label={t("groupSettings.tabsAriaLabel")}
      >
        {TAB_DEFINITIONS.map((tab, index) => {
          const isActive = activeTab === tab.id;
          const badge = getBadge(tab.id);
          return (
            <button
              key={tab.id}
              ref={(el) => {
                buttonRefs.current[tab.id] = el;
              }}
              id={`group-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`group-tabpanel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              className={`${styles.tabButton} ${isActive ? styles.tabButtonActive : ""}`}
              onClick={() => onChange(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {tab.icon}
              <span>{t(tab.labelKey)}</span>
              {badge !== undefined && (
                <span className={styles.tabBadge}>{badge}</span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default GroupSettingsTabs;
