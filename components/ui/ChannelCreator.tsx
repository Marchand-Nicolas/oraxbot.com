import { useEffect, useRef, useState } from "react";
import type { useGuildChannels } from "../../hooks/useGuildChannels";
import type { Channel } from "../../types";
import { t } from "../../utils/i18n";
import { platformApi } from "../../utils/platformApi";
import styles from "../../styles/components/ui/ChannelCreator.module.css";

interface Props {
  creation: ReturnType<typeof useGuildChannels>["creation"];
  onSelect: (channel: Channel) => void;
  disabled?: boolean;
}

export default function ChannelCreator({ creation, onSelect, disabled }: Props) {
  const [error, setError] = useState("");
  const request = useRef<AbortController | null>(null);

  const setCreating = creation?.setCreating;
  useEffect(() => {
    setError("");
    return () => {
      request.current?.abort();
      setCreating?.(false);
    };
  }, [creation?.guildId, setCreating]);

  if (!creation) return null;
  const busy = disabled || creation.creating;

  async function create() {
    if (!creation || busy) return;
    const controller = new AbortController();
    request.current = controller;
    creation.setCreating(true);
    setError("");
    try {
      const { result, message } = await platformApi<{ result: Channel | false; message?: string }>(
        "create_guild_channel",
        { guildId: creation.guildId },
        { platform: creation.platform, signal: controller.signal },
      );
      if (controller.signal.aborted) return;
      if (!result || !result.id || !result.name) {
        setError(message || t("join.createChannelFailed"));
        return;
      }
      creation.add(result);
      onSelect(result);
    } catch {
      if (!controller.signal.aborted) setError(t("join.createChannelFailed"));
    } finally {
      if (!controller.signal.aborted) creation.setCreating(false);
    }
  }

  return (
    <div className={styles.creator}>
      <button type="button" disabled={busy} onClick={create}>
        {t(creation.creating ? "common.loading" : "join.createChannel")}
      </button>
      {error && <span role="alert">{error}</span>}
    </div>
  );
}
