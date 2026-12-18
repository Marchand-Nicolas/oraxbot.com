import { useEffect, useState } from "react";
import styles from "../../styles/components/dashboard/CreateGroupMenu.module.css";
import { unmountRoot } from "../../utils/reactRoot";
import { platformApi } from "../../utils/platformApi";
import type { Channel, OraxPlusStatus } from "../../types";
import type { PlatformConfig } from "../../utils/platforms";
import { t } from "../../utils/i18n";
import ActionModal from "../ui/ActionModal";
import SearchableList from "../ui/SearchableList";
import ChannelIcon from "../ui/icons/ChannelIcon";

interface CreateGroupMenuProps {
  guildId: string | string[] | undefined;
  setRefreshGuildDatas: (value: boolean) => void;
  ownedGroupsCount?: number;
  oraxPlus?: OraxPlusStatus;
  onGroupLimitReached?: () => void;
  onGroupCreated?: (groupId: number | string, groupName: string) => void;
  platform?: PlatformConfig;
}

type CreatedGroup = { result: "success"; id: number | string; link: string };

export default function CreateGroupMenu(props: CreateGroupMenuProps) {
  const { guildId, platform, oraxPlus, ownedGroupsCount: owned = 0 } = props;
  const limit = oraxPlus?.limits?.groupsPerGuild || 2;
  const [name, setName] = useState("");
  const [group, setGroup] = useState<CreatedGroup | null>(null);
  const [creating, setCreating] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const [channels, setChannels] = useState<Channel[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!group || loadFailed) return;
    const controller = new AbortController();
    platformApi<{ result: Channel[] }>("get_guild_channels", { guildId }, {
      platform,
      signal: controller.signal,
    }).then(({ result }) => {
      if (Array.isArray(result)) setChannels(result);
      else setLoadFailed(true);
    }).catch(() => {
      if (!controller.signal.aborted) setLoadFailed(true);
    });
    return () => controller.abort();
  }, [group, guildId, platform, loadFailed]);

  function close() {
    unmountRoot(document.getElementById("menu"));
    if (!group) return;
    if (props.onGroupCreated) props.onGroupCreated(group.id, name.trim());
    else props.setRefreshGuildDatas(true);
  }

  async function create() {
    if (creating || group || !name.trim()) return;
    setCreating(true);
    setError("");
    try {
      const data = await platformApi<CreatedGroup | { result: false; error: number }>(
        "create_group",
        { guildId, groupName: name.trim() },
        { platform },
      );
      if (data.result === "success") {
        setGroup(data);
      } else if (data.error === 2 && !oraxPlus?.active && props.onGroupLimitReached) {
        close();
        props.onGroupLimitReached();
      } else {
        setError(data.error === 2
          ? t("createGroup.groupLimitError", { owned, limit })
          : t("createGroup.creationFailedDesc"));
      }
    } catch {
      setError(t("createGroup.creationFailedDesc"));
    } finally {
      setCreating(false);
    }
  }

  async function connect(channel: Channel) {
    if (!group || pending) return;
    setPending(channel.id);
    setError("");
    try {
      const data = await platformApi<{ success: boolean; message?: string; error?: string }>(
        "join_group_with_link",
        { guildId, channelId: channel.id, linkId: group.link },
        { platform },
      );
      if (data.success) close();
      else setError(data.message || data.error || t("join.errorGeneric"));
    } catch {
      setError(t("join.errorGeneric"));
    } finally {
      setPending(null);
    }
  }

  return (
    <ActionModal
      title={group ? t("createGroup.successDesc") : t("createGroup.title")}
      onClose={close}
      busy={creating || pending !== null}
      description={group ? (
        <div className={styles.step}>
          <p>{t("createGroup.firstChannel", { name: name.trim() })}</p>
          {error && <p role="alert" className={styles.error}>{error}</p>}
          {loadFailed ? (
            <p role="alert" className={styles.error}>{t("createGroup.channelLoadFailedDesc")}</p>
          ) : (
            <SearchableList
              items={channels ?? []}
              getKey={(channel) => channel.id}
              getLabel={(channel) => channel.name}
              renderIcon={(channel) => <ChannelIcon type={channel.type} />}
              onSelect={connect}
              loading={channels === null}
              loadingText={t("join.loadingChannels")}
              pendingKey={pending}
              minItemsForSearch={1}
              searchPlaceholder={t("join.searchChannels")}
              emptyText={t("join.noChannelAvailable")}
              noResultsText={t("join.noChannelMatches")}
              clearSearchLabel={t("join.clearSearch")}
              autoFocus
            />
          )}
        </div>
      ) : (
        <form className={styles.step} onSubmit={(event) => {
          event.preventDefault();
          create();
        }}>
          <label>
            {t("createGroup.groupNamePlaceholder")}
            <input className={styles.name} value={name} disabled={creating}
              onChange={(event) => setName(event.target.value)} required />
          </label>
          <small>{t(oraxPlus?.active ? "createGroup.quotaWithPlus" : "createGroup.quotaFree", { owned, limit })}</small>
          {error && <p role="alert" className={styles.error}>{error}</p>}
        </form>
      )}
      actions={group ? [
        { label: t("createGroup.skip"), onClick: close },
        ...(loadFailed ? [{ label: t("createGroup.retry"), onClick: () => setLoadFailed(false) }] : []),
      ] : [
        { label: t("common.cancel"), onClick: close },
        {
          label: creating ? t("common.loading") : t("common.create"),
          variant: "primary",
          disabled: !name.trim(),
          onClick: create,
        },
      ]}
    />
  );
}
