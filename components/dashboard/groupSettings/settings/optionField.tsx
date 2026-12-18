import { useEffect, useState, type ChangeEvent } from "react";
import config from "../../../../utils/config.json";
import { useGuildChannels } from "../../../../hooks/useGuildChannels";
import ChannelCreator from "../../../ui/ChannelCreator";
import styles from "../../../../styles/components/dashboard/groupSettings/settings.module.css";
import { platformApi } from "../../../../utils/platformApi";
import {
  getSettingString,
  useOptionalGroupSettings,
} from "../../../../hooks/useGroupSettings";
import { t } from "../../../../utils/i18n";

interface Option {
  id?: string;
  name?: string;
  value?: string;
  label?: string;
}

interface OptionsFieldProps {
  label: string;
  fieldName: string;
  description?: string;
  guildId?: string | string[];
  // Channel scope: reads/writes the channel's own settings instead of the
  // group settings shared through the context.
  channelId?: string | string[];
  options?: Option[];
}

const OptionsField = ({
  label,
  fieldName,
  description = "",
  guildId,
  channelId,
  options = [],
}: OptionsFieldProps) => {
  const groupSettings = useOptionalGroupSettings();
  const [channelValue, setChannelValue] = useState("");
  const { channels, creation } = useGuildChannels(options.length || !fieldName ? undefined : guildId);
  const availableOptions: Option[] = options.length ? options : channels;
  const fieldValue = channelId
    ? channelValue
    : getSettingString(groupSettings?.settings ?? {}, fieldName);

  useEffect(() => {
    if (!guildId || !fieldName) return;

    if (channelId) {
      platformApi<Record<string, unknown>>(
        `${config.apiV2}get_channel_settings_field`,
        { channelId, fieldName },
      ).then((data) => {
        setChannelValue(
          typeof data[fieldName] != "undefined"
            ? String(data[fieldName])
            : "",
        );
      });
    }
  }, [guildId, channelId, fieldName]);

  const handleChange = (value: string) => {
    if (channelId) {
      setChannelValue(value);
      platformApi(`${config.apiV2}set_channel_settings_field`, {
        channelId,
        fieldName,
        fieldValue: value,
      });
      return;
    }
    groupSettings?.saveSetting(fieldName, value);
  };

  return (
    <>
      <label htmlFor={fieldName}>
        <strong>{label}</strong>
      </label>
      {description && (
        <label className="hint" style={{ display: "block", marginTop: 4 }}>
          {description}
        </label>
      )}
      <select
        className={styles.selectInput}
        value={fieldValue}
        disabled={creation?.creating}
        onChange={(e: ChangeEvent<HTMLSelectElement>) =>
          handleChange(e.target.value)
        }
        id={fieldName}
      >
        <option value="">{t("channelSettings.selectOption")}</option>
        {availableOptions.map((option, index) => (
          <option key={`option_${index}`} value={option.id || option.value}>
            {option.name || option.label}
          </option>
        ))}
      </select>
      <ChannelCreator creation={creation} onSelect={({ id }) => handleChange(id)} />
    </>
  );
};

export default OptionsField;
