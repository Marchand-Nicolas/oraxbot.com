import { useState } from "react";
import { useRouter } from "next/router";
import styles from "../../../../styles/dashboard/OwnedGroup.module.css";
import type { OraxPlusStatus } from "../../../../types";
import { getPlatform } from "../../../../utils/platforms";
import type { OraxPlusPricing } from "../../../../utils/pricing";
import { t, getVoteLabel, getGlobalLanguage } from "../../../../utils/i18n";
import popup from "../../../../utils/popup";
import OraxPlusPaywallModal from "../../../ui/OraxPlusPaywallModal";
import StarIcon from "../../../ui/icons/StarIcon";
import ModeratorsField from "../ModeratorsField";
import MutedUsersWindow from "../MutedUsersWindow";
import CheckboxField from "../settings/checkboxField";
import LogMessages from "../settings/logMessages";
import TextField from "../settings/textField";
import TextareaField from "../settings/textareaField";

interface ModerationTabProps {
  groupId?: string | string[];
  guildId?: string;
  oraxPlus?: OraxPlusStatus;
  onRefreshOraxPlus?: () => Promise<OraxPlusStatus | undefined>;
  onStartOraxPlusVote?: () => void;
  onStartOraxPlusCheckout: (plan: "monthly" | "lifetime") => void;
  pricing: OraxPlusPricing;
}

const ModerationTab = ({
  groupId,
  guildId,
  oraxPlus,
  onRefreshOraxPlus,
  onStartOraxPlusVote,
  onStartOraxPlusCheckout,
  pricing,
}: ModerationTabProps) => {
  const router = useRouter();
  const { platform: platformSlug } = router.query;
  const platform =
    typeof platformSlug === "string" ? getPlatform(platformSlug) : undefined;
  const voteProvider = platform?.vote;
  const voteLabelText = voteProvider
    ? getVoteLabel(getGlobalLanguage(), voteProvider.provider)
    : "";
  const [showImageModerationModal, setShowImageModerationModal] =
    useState(false);
  const hasOraxPlus = !!oraxPlus?.active;
  const shouldBlockImageModeration = !!oraxPlus && !hasOraxPlus;

  const requireOraxPlus = async () => {
    if (hasOraxPlus) return true;

    const latestOraxPlus = await onRefreshOraxPlus?.();
    if (latestOraxPlus?.active) return true;

    setShowImageModerationModal(true);
    return false;
  };

  return (
    <div className={styles.settingsContainer}>
      <div className={styles.tabSettingsGrid}>
        {/* Team, Muted Users & Logs Column */}
        <div className={styles.settingsColumn}>
          <h3 className={styles.sectionTitle}>
            {t("groupSettings.moderationSecurity")}
          </h3>

          <div className={styles.settingItem}>
            <ModeratorsField groupId={groupId} guildId={guildId} />
          </div>

          <div className={styles.settingItem}>
            <div className={styles.mutedUsersRow}>
              <div className={styles.mutedUsersInfo}>
                <strong>{t("groupSettings.mutedUsersTitle")}</strong>
                <p className={styles.mutedUsersDesc}>
                  {t("groupSettings.mutedUsersDesc")}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  popup(
                    t("groupSettings.mutedUsersTitle"),
                    <MutedUsersWindow groupId={groupId} guildId={guildId} />,
                    "default",
                    {
                      close: true,
                      customButtonName: t("common.close"),
                    },
                  )
                }
                className="button round normal"
              >
                {t("groupSettings.viewMutedUsers")}
              </button>
            </div>
          </div>

          <div className={styles.settingItem}>
            <LogMessages guildId={guildId} />
          </div>

          <div className={styles.settingItem}>
            <CheckboxField
              label={t("groupSettings.imageModeration")}
              description={t("groupSettings.imageModerationDesc")}
              fieldName="imageModeration"
              forceUnchecked={shouldBlockImageModeration}
              onBeforeEnable={requireOraxPlus}
              labelAdornment={
                <span
                  className={styles.oraxPlusTooltip}
                  aria-label={t("oraxPlus.only")}
                  tabIndex={0}
                >
                  <StarIcon className={styles.oraxPlusIcon} />
                  <span className={styles.oraxPlusTooltipText} role="tooltip">
                    {t("oraxPlus.only")}
                  </span>
                </span>
              }
            />
          </div>
        </div>

        {/* Rules & Blacklist Column */}
        <div className={styles.settingsColumn}>
          <h3 className={styles.sectionTitle}>
            {t("groupSettings.rulesAndBlacklist")}
          </h3>

          <div className={styles.settingItem}>
            <TextField
              label={t("groupSettings.blacklist")}
              description={t("groupSettings.blacklistDesc")}
              fieldName="wordBlacklist"
              placeholder={t("groupSettings.blacklistPlaceholder")}
              parser={(value) => value.replace(/\s*,\s*/g, ",")}
            />
          </div>

          <div className={styles.settingItem}>
            <TextareaField
              label={t("groupSettings.interservRules")}
              description={t("groupSettings.interservRulesDesc")}
              fieldName="rules"
              placeholder={t("groupSettings.interservRulesPlaceholder")}
              rows={8}
            />
          </div>
        </div>
      </div>

      {showImageModerationModal && (
        <OraxPlusPaywallModal
          title={t("oraxPlus.requiredTitle")}
          description={
            <p>
              {voteProvider
                ? t("oraxPlus.imageModerationRequiredDesc", {
                    vote: voteLabelText,
                  })
                : t("oraxPlus.imageModerationRequiredDescNoVote").trim()}
            </p>
          }
          origin="image_moderation"
          guildId={guildId || ""}
          groupId={typeof groupId === "string" ? groupId : undefined}
          platform={platform}
          pricing={pricing}
          voteLabel={voteLabelText}
          onVote={onStartOraxPlusVote}
          onCheckout={onStartOraxPlusCheckout}
          onClose={() => setShowImageModerationModal(false)}
        />
      )}
    </div>
  );
};

export default ModerationTab;
