import type { ChangeEvent } from "react";
import TextInput from "../../../ui/textInput";
import { getSettingString, useGroupSettings } from "../../../../hooks/useGroupSettings";
import { t } from "../../../../utils/i18n";

const CustomUsernames = () => {
  const { settings, saveSetting } = useGroupSettings();

  return (
    <>
      <label htmlFor="custom-usernames-pattern">
        <strong>{t("groupSettings.customUsernamesPattern")}</strong>
      </label>
      <label>
        {t("groupSettings.customUsernamesDesc", {
          username: "{username}",
          nickname: "{nickname}",
          serverName: "{serverName}",
          role: "{role}",
        })}
      </label>
      <TextInput
        placeholder={t("groupSettings.customUsernamesPlaceholder")}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          saveSetting("customUsernamesPattern", e.target.value)
        }
        value={getSettingString(settings, "customUsernamesPattern")}
        id="custom-usernames-pattern"
      />
      <label htmlFor="custom-user-pp-url" style={{ marginTop: "1.5rem" }}>
        <strong>{t("groupSettings.customPictureLabel")}</strong>
      </label>
      <label>
        {t("groupSettings.customPictureDesc", {
          userAvatarUrl: "{userAvatarUrl}",
        })}
      </label>
      <TextInput
        placeholder={t("groupSettings.customPicturePlaceholder")}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          saveSetting("customUserPPUrl", e.target.value)
        }
        value={getSettingString(settings, "customUserPPUrl")}
        id="custom-user-pp-url"
      />
    </>
  );
};

export default CustomUsernames;
