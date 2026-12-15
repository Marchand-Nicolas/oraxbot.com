import Image from "next/image";
import { useRouter } from "next/router";
import styles from "../../../../styles/dashboard/OwnedGroup.module.css";
import advancedStyles from "../../../../styles/components/dashboard/groupSettings/advancedSettings.module.css";
import fire from "../../../../public/icons/fire.svg";
import drop from "../../../../public/icons/drop.svg";
import popup from "../../../../utils/popup";
import { platformApi } from "../../../../utils/platformApi";
import { useGroupSettings } from "../../../../hooks/useGroupSettings";
import { t } from "../../../../utils/i18n";
import TextField from "../settings/textField";

interface AdvancedTabProps {
  groupId?: string | string[];
  guildId?: string;
}

const AdvancedTab = ({ groupId, guildId }: AdvancedTabProps) => {
  const router = useRouter();
  const { settings, saveSetting } = useGroupSettings();
  const disableUserWarningMessage = !!settings.disableUserWarningMessage;
  const disableDeleteSync = !!settings.disableDeleteSync;

  return (
    <div className={styles.settingsContainer}>
      <div className={styles.tabSettingsGrid}>
        {/* Privacy & Sync Column */}
        <div className={styles.settingsColumn}>
          <h3 className={styles.sectionTitle}>
            {t("groupSettings.privacySync")}
          </h3>

          <div className={styles.settingItem}>
            <div className={advancedStyles.line}>
              <input
                checked={disableUserWarningMessage}
                onChange={(e) => {
                  if (!e.target.checked) {
                    saveSetting("disableUserWarningMessage", false);
                    return;
                  }
                  popup(
                    t("groupSettings.dangerousTitle"),
                    t("groupSettings.dangerousDesc"),
                    "default",
                    {
                      icon: fire.src
                        ? {
                            src: fire.src,
                            height: fire.height,
                            width: fire.width,
                          }
                        : undefined,
                      buttons: [
                        {
                          name: t("common.cancel"),
                          className: "normal",
                        },
                        {
                          name: t("common.continue"),
                          className: "dangerous",
                          action: () =>
                            saveSetting("disableUserWarningMessage", true),
                        },
                      ],
                    },
                  );
                }}
                type="checkbox"
                id="remove-user-warning-message"
              />
              <label htmlFor="remove-user-warning-message">
                {t("groupSettings.disableUserWarning")}
              </label>
            </div>
            <div className={advancedStyles.illustrationContainer}>
              <Image
                src="/illustrations/userWarningMessage.png"
                alt="User warning message example"
                width={1200}
                height={800}
                unoptimized
                style={{ width: "100%", height: "auto" }}
              />
            </div>
          </div>

          <div className={styles.settingItem}>
            <TextField
              label={t("groupSettings.customWarningMsg")}
              description={t("groupSettings.customWarningMsgDesc")}
              fieldName="customWarningMessage"
              placeholder={t("groupSettings.customWarningMsgPlaceholder")}
            />
          </div>

          <div className={styles.settingItem}>
            <div className={advancedStyles.line}>
              <input
                checked={disableDeleteSync}
                onChange={(e) =>
                  saveSetting("disableDeleteSync", e.target.checked)
                }
                type="checkbox"
                id="disable-delete-sync"
              />
              <label htmlFor="disable-delete-sync">
                {t("groupSettings.disableDeleteSync")}
              </label>
            </div>
          </div>
        </div>

        {/* Group Management Column */}
        <div className={styles.settingsColumn}>
          <h3 className={styles.sectionTitle}>
            {t("groupSettings.groupManagement")}
          </h3>

          <div className={styles.settingItem}>
            <div className={styles.actionsRow}>
              <button
                type="button"
                onClick={() =>
                  popup(t("groupSettings.renameGroup"), <div></div>, "error", {
                    icon: drop.src
                      ? {
                          src: drop.src,
                          height: drop.height,
                          width: drop.width,
                        }
                      : undefined,
                    close: true,
                    buttons: [
                      {
                        name: t("common.cancel"),
                        className: "border normal",
                      },
                      {
                        name: t("common.rename"),
                        action: function () {
                          platformApi<{ result?: boolean }>(
                            "rename_interserv_group",
                            {
                              groupId,
                              guildId,
                              newName: (
                                document.getElementById(
                                  "renameGroupInput",
                                ) as HTMLInputElement | null
                              )?.value,
                            },
                          ).then((datas) => {
                            if (datas.result) {
                              router.push(
                                `/dashboard/${router.query.platform}?guild=${guildId}`,
                              );
                            }
                          });
                        },
                      },
                    ],
                    content: (
                      <input
                        id="renameGroupInput"
                        className="textInput normal"
                        placeholder={t("groupSettings.newGroupNamePlaceholder")}
                      />
                    ),
                  })
                }
                className="button round normal"
              >
                {t("groupSettings.renameGroup")}
              </button>

              <button
                type="button"
                onClick={() =>
                  popup(
                    t("groupSettings.deleteGroup"),
                    t("groupSettings.deleteGroupDesc"),
                    "error",
                    {
                      icon: fire.src
                        ? {
                            src: fire.src,
                            height: fire.height,
                            width: fire.width,
                          }
                        : undefined,
                      close: true,
                      customButtonName: t("common.delete"),
                      action: function () {
                        platformApi<{ result?: boolean }>(
                          "delete_interserv_group",
                          {
                            groupId,
                            guildId,
                          },
                        ).then((datas) => {
                          if (datas.result) {
                            router.push(
                              `/dashboard/${router.query.platform}?guild=${guildId}`,
                            );
                          }
                        });
                      },
                    },
                  )
                }
                className="button round dangerous"
              >
                {t("groupSettings.deleteGroup")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedTab;
