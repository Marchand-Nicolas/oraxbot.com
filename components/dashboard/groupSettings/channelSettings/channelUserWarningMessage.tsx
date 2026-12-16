import styles from "../../../../styles/components/dashboard/groupSettings/advancedSettings.module.css";
import { useEffect, useState } from "react";
import { platformApi } from "../../../../utils/platformApi";
import { t } from "../../../../utils/i18n";

interface ChannelUserWarningMessageProps {
  guildId?: string | string[];
  channelId?: string | string[];
}

const ChannelUserWarningMessage = ({
  guildId,
  channelId,
}: ChannelUserWarningMessageProps) => {
  const [userWarningMessage, setUserWarningMessage] = useState(false);

  useEffect(() => {
    if (!guildId || !channelId) return;
    platformApi<{ success?: boolean; userWarningMessage?: unknown }>(
      "get_channel_settings_field",
      {
        guildId,
        channelId,
        fieldName: "userWarningMessage",
      },
    ).then(
      (data) =>
        data.success && setUserWarningMessage(!!data.userWarningMessage),
    );
  }, [guildId, channelId]);

  return (
    <div className={styles.line}>
      <input
        checked={userWarningMessage}
        onChange={(e) => {
          const checked = e.target.checked;
          setUserWarningMessage(checked);
          platformApi("set_channel_settings_field", {
            guildId,
            channelId,
            fieldName: "userWarningMessage",
            fieldValue: checked,
          });
        }}
        type="checkbox"
        id="user-warning-message"
      />
      <label htmlFor="user-warning-message">
        {t("groupSettings.userWarningMessage")}
      </label>
    </div>
  );
};

export default ChannelUserWarningMessage;
