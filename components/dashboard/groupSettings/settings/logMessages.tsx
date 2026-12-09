import { useEffect, useState, type ChangeEvent } from "react";
import styles from "../../../../styles/components/dashboard/groupSettings/settings.module.css";
import { platformApi } from "../../../../utils/platformApi";
import type { Channel } from "../../../../types";
import { getSettingString, useGroupSettings } from "../../../../hooks/useGroupSettings";
import { t } from "../../../../utils/i18n";

interface LogMessagesProps {
  guildId?: string | string[];
}

const LogMessages = ({ guildId }: LogMessagesProps) => {
  const { settings, saveSetting } = useGroupSettings();
  const [channels, setChannels] = useState<Channel[]>([]);

  useEffect(() => {
    if (guildId)
      platformApi<{ result?: Channel[] }>("get_guild_channels", { guildId })
        .then((res) => {
          setChannels(res.result || []);
        });
  }, [guildId]);

  return (
    <>
      <label>
        <strong>{t("groupSettings.logMessagesLabel")}</strong>
      </label>
      <select
        id="selectChannel"
        className={styles.selectInput}
        value={getSettingString(settings, "logMessagesInChannel")}
        onChange={(e: ChangeEvent<HTMLSelectElement>) =>
          saveSetting("logMessagesInChannel", e.target.value)
        }
      >
        <option value="">{t("groupSettings.noLog")}</option>
        {channels.map((channel, index) => (
          <option key={"option_" + index} value={channel.id}>
            {channel.name}
          </option>
        ))}
      </select>
    </>
  );
};

export default LogMessages;
