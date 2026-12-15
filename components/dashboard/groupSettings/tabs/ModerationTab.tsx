import styles from "../../../../styles/dashboard/OwnedGroup.module.css";
import { t } from "../../../../utils/i18n";
import popup from "../../../../utils/popup";
import ModeratorsField from "../ModeratorsField";
import MutedUsersWindow from "../MutedUsersWindow";
import LogMessages from "../settings/logMessages";
import TextField from "../settings/textField";
import TextareaField from "../settings/textareaField";

interface ModerationTabProps {
  groupId?: string | string[];
  guildId?: string;
}

const ModerationTab = ({ groupId, guildId }: ModerationTabProps) => {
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
    </div>
  );
};

export default ModerationTab;
