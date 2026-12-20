import { useState } from "react";
import { useRouter } from "next/router";
import styles from "../../../../styles/dashboard/OwnedGroup.module.css";
import type { OraxPlusStatus } from "../../../../types";
import { getPlatform } from "../../../../utils/platforms";
import type { OraxPlusPricing } from "../../../../utils/pricing";
import { t, getVoteLabel, getGlobalLanguage } from "../../../../utils/i18n";
import OraxPlusPaywallModal from "../../../ui/OraxPlusPaywallModal";
import StarIcon from "../../../ui/icons/StarIcon";
import { useGroupSettings } from "../../../../hooks/useGroupSettings";
import CustomUsernames from "../settings/customUsernames";
import OptionsField from "../settings/optionField";
import CheckboxField from "../settings/checkboxField";

interface GeneralTabProps {
  oraxPlus?: OraxPlusStatus;
  onRefreshOraxPlus?: () => Promise<OraxPlusStatus | undefined>;
  onStartOraxPlusVote?: () => void;
  onStartOraxPlusCheckout: (plan: "monthly" | "lifetime") => void;
  pricing: OraxPlusPricing;
}

const GeneralTab = ({
  oraxPlus,
  onRefreshOraxPlus,
  onStartOraxPlusVote,
  onStartOraxPlusCheckout,
  pricing,
}: GeneralTabProps) => {
  const router = useRouter();
  const params = new URLSearchParams(router.asPath.split("?")[1]);
  const guildId = params.get("guild") || "";
  const { groupId, platform: platformSlug } = router.query;
  const platform =
    typeof platformSlug === "string" ? getPlatform(platformSlug) : undefined;
  const voteProvider = platform?.vote;
  const voteLabelText = voteProvider
    ? getVoteLabel(getGlobalLanguage(), voteProvider.provider)
    : "";
  const [showTranslationModal, setShowTranslationModal] = useState(false);
  const { settings } = useGroupSettings();
  const autoEventsEnabled = !!settings.autoEvents;
  const hasOraxPlus = !!oraxPlus?.active;
  const shouldBlockTranslation = !!oraxPlus && !hasOraxPlus;

  const requireOraxPlus = async () => {
    if (hasOraxPlus) return true;

    const latestOraxPlus = await onRefreshOraxPlus?.();
    if (latestOraxPlus?.active) return true;

    setShowTranslationModal(true);
    return false;
  };

  return (
    <div className={styles.settingsContainer}>
      <div className={styles.tabSettingsGrid}>
        {/* Appearance & Format Column */}
        <div className={styles.settingsColumn}>
          <h3 className={styles.sectionTitle}>
            {t("groupSettings.appearanceFormat")}
          </h3>

          <div className={styles.settingItem}>
            <CustomUsernames />
          </div>

          <div className={styles.settingItem}>
            <OptionsField
              label={t("groupSettings.repliesStyle")}
              fieldName="replyStyle"
              options={[
                { name: t("groupSettings.repliesModern"), value: "modern" },
                { name: t("groupSettings.repliesEmbed"), value: "embed" },
                { name: t("groupSettings.repliesQuote"), value: "quote" },
                {
                  name: t("groupSettings.repliesQuoteNoButton"),
                  value: "quoteNoButton",
                },
                {
                  name: t("groupSettings.repliesEmbedNoButton"),
                  value: "embedNoButton",
                },
              ]}
            />
          </div>

          <div className={styles.settingItem}>
            <OptionsField
              label={t("groupSettings.emojiFallback")}
              fieldName="emojiFallback"
              options={[
                {
                  name: t("groupSettings.emojiFallbackSearch"),
                  value: "search",
                },
                {
                  name: t("groupSettings.emojiFallbackImage"),
                  value: "image",
                },
              ]}
            />
          </div>
        </div>

        {/* Behavior & Features Column */}
        <div className={styles.settingsColumn}>
          <h3 className={styles.sectionTitle}>
            {t("groupSettings.behaviorFeatures")}
          </h3>

          <div className={styles.settingItem}>
            <CheckboxField
              label={t("groupSettings.allowEveryone")}
              description={t("groupSettings.allowEveryoneDesc")}
              fieldName="allowEveryone"
            />
          </div>

          <div className={styles.settingItem}>
            <CheckboxField
              label={t("groupSettings.syncMentions")}
              description={t("groupSettings.syncMentionsDesc")}
              fieldName="syncMentions"
            />
          </div>

          <div className={styles.settingItem}>
            <CheckboxField
              label={t("groupSettings.syncReactions")}
              description={t("groupSettings.syncReactionsDesc")}
              fieldName="syncReactions"
            />
          </div>

          <div className={styles.settingItem}>
            <CheckboxField
              label={t("groupSettings.acceptCalls")}
              description={
                <>
                  {t("groupSettings.acceptCallsDesc")}{" "}
                  <a
                    href="https://docs.oraxbot.com/commands/call"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "underline" }}
                  >
                    {t("groupSettings.learnMore")}
                  </a>
                </>
              }
              fieldName="acceptCalls"
            />
          </div>

          <div className={styles.settingItem}>
            <CheckboxField
              label={t("groupSettings.autoEvents")}
              description={t("groupSettings.autoEventsDesc")}
              fieldName="autoEvents"
            />
          </div>

          {autoEventsEnabled && (
            <div className={styles.settingItem}>
              <OptionsField
                label={t("groupSettings.autoEventsFrequency")}
                description={t("groupSettings.autoEventsFrequencyDesc")}
                fieldName="autoEventsFrequency"
                options={[
                  {
                    name: t("groupSettings.autoEventsFrequencyLow"),
                    value: "low",
                  },
                  {
                    name: t("groupSettings.autoEventsFrequencyMedium"),
                    value: "medium",
                  },
                  {
                    name: t("groupSettings.autoEventsFrequencyHigh"),
                    value: "high",
                  },
                ]}
              />
            </div>
          )}

          <div className={styles.settingItem}>
            <CheckboxField
              label={t("groupSettings.translation")}
              description={t("groupSettings.translationDesc")}
              fieldName="translation"
              forceUnchecked={shouldBlockTranslation}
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
      </div>

      {showTranslationModal && (
        <OraxPlusPaywallModal
          title={t("oraxPlus.requiredTitle")}
          description={
            <p>
              {voteProvider
                ? t("oraxPlus.requiredDesc", { vote: voteLabelText })
                : t("oraxPlus.requiredDescNoVote").trim()}
            </p>
          }
          origin="translation"
          guildId={guildId}
          groupId={typeof groupId === "string" ? groupId : undefined}
          platform={platform}
          pricing={pricing}
          voteLabel={voteLabelText}
          onVote={onStartOraxPlusVote}
          onCheckout={onStartOraxPlusCheckout}
          onClose={() => setShowTranslationModal(false)}
        />
      )}
    </div>
  );
};

export default GeneralTab;
