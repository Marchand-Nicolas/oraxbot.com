import type { ChangeEvent } from "react";
import styles from "../../../../styles/components/dashboard/groupSettings/settings.module.css";
import { useGuildChannels } from "../../../../hooks/useGuildChannels";
import ChannelCreator from "../../../ui/ChannelCreator";
import { getSettingString, useGroupSettings } from "../../../../hooks/useGroupSettings";
import { t } from "../../../../utils/i18n";

interface LogMessagesProps {
  guildId?: string | string[];
}

const LogMessages = ({ guildId }: LogMessagesProps) => {
  const { settings, saveSetting } = useGroupSettings();
  const { channels, creation } = useGuildChannels(guildId);

  return (
    <>
      <label>
        <strong>{t("groupSettings.logMessagesLabel")}</strong>
      </label>
      <select
        id="selectChannel"
        disabled={creation?.creating}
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
      <ChannelCreator creation={creation} onSelect={({ id }) => saveSetting("logMessagesInChannel", id)} />
    </>
  );
};

export default LogMessages;
