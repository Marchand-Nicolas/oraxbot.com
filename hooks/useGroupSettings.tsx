import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { platformApi } from "../utils/platformApi";

export type GroupSettings = Record<string, unknown>;

interface GroupSettingsContextValue {
  settings: GroupSettings;
  saveSetting: (fieldName: string, fieldValue: unknown) => void;
}

// `null` while the settings are loading, or outside a provider.
const GroupSettingsContext =
  createContext<GroupSettingsContextValue | null>(null);

interface GroupSettingsProviderProps {
  groupId?: string | string[];
  guildId?: string | string[];
  fallback?: ReactNode;
  children: ReactNode;
}

/**
 * Loads every group setting in one `get_group_settings` request and shares
 * the result with all descendant fields, so opening a group no longer fires
 * one request per field.
 *
 * `children` is only rendered once the settings are loaded (`fallback` until
 * then), so fields can use the context as their single source of truth.
 * `saveSetting` updates that state immediately and persists the single
 * changed field through `set_group_settings_field`.
 */
export function GroupSettingsProvider({
  groupId,
  guildId,
  fallback = null,
  children,
}: GroupSettingsProviderProps) {
  const [settings, setSettings] = useState<GroupSettings | null>(null);

  useEffect(() => {
    if (!groupId || !guildId) return;
    let cancelled = false;
    setSettings(null);
    platformApi<{ success?: boolean; settings?: GroupSettings }>(
      "get_group_settings",
      { groupId, guildId },
    )
      .then((data) => {
        if (!cancelled) {
          setSettings(data?.success && data.settings ? data.settings : {});
        }
      })
      .catch(() => {
        if (!cancelled) setSettings({});
      });
    return () => {
      cancelled = true;
    };
  }, [groupId, guildId]);

  const saveSetting = useCallback(
    (fieldName: string, fieldValue: unknown) => {
      setSettings((prev) => ({ ...(prev ?? {}), [fieldName]: fieldValue }));
      platformApi("set_group_settings_field", {
        groupId,
        guildId,
        fieldName,
        fieldValue,
      });
    },
    [groupId, guildId],
  );

  const value = useMemo(
    () => (settings ? { settings, saveSetting } : null),
    [settings, saveSetting],
  );

  return (
    <GroupSettingsContext.Provider value={value}>
      {settings ? children : fallback}
    </GroupSettingsContext.Provider>
  );
}

/** Group settings fields always sit under the provider once rendered. */
export function useGroupSettings(): GroupSettingsContextValue {
  const context = useContext(GroupSettingsContext);
  if (!context) {
    throw new Error(
      "useGroupSettings must be used within a GroupSettingsProvider",
    );
  }
  return context;
}

/** Nullable variant for components that also render outside a provider. */
export function useOptionalGroupSettings() {
  return useContext(GroupSettingsContext);
}

export function getSettingString(
  settings: GroupSettings,
  fieldName: string,
): string {
  const value = settings[fieldName];
  return typeof value === "string" ? value : "";
}
