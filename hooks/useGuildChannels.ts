import { useEffect, useState } from "react";
import type { Channel } from "../types";
import { getCurrentPlatform, platformApi } from "../utils/platformApi";
import type { PlatformConfig } from "../utils/platforms";

interface GuildChannelsResponse {
  result?: Channel[] | false;
  canCreateChannel?: boolean;
}

export function useGuildChannels(
  guild: string | string[] | undefined,
  platform: PlatformConfig | undefined = getCurrentPlatform(),
) {
  const guildId = Array.isArray(guild) ? guild[0] : guild;
  const [attempt, setAttempt] = useState(0);
  const [creating, setCreating] = useState(false);
  const [data, setData] = useState<{
    guildId: string;
    platform?: PlatformConfig;
    channels: Channel[];
    canCreate: boolean;
    failed: boolean;
  }>();

  useEffect(() => {
    setData(undefined);
    setCreating(false);
    if (!guildId) return;
    const controller = new AbortController();
    const { signal } = controller;
    function loaded(response: GuildChannelsResponse) {
      if (signal.aborted || !guildId) return;
      const valid = Array.isArray(response.result);
      setData({
        guildId,
        platform,
        channels: Array.isArray(response.result) ? response.result : [],
        canCreate: valid && response.canCreateChannel === true,
        failed: !valid,
      });
    }
    platformApi<GuildChannelsResponse>("get_guild_channels", { guildId }, { platform, signal })
      .then(loaded)
      .catch(() => loaded({}));
    return () => controller.abort();
  }, [guildId, platform, attempt]);

  const current = data?.guildId === guildId && data?.platform === platform ? data : undefined;
  return {
    channels: current?.channels ?? [],
    loading: !!guildId && !current,
    failed: !!current?.failed,
    retry: () => setAttempt((value) => value + 1),
    creation: current?.canCreate && platform?.slug === "discord" ? {
      creating,
      setCreating,
      guildId: current.guildId,
      platform,
      add(channel: Channel) {
        setData((prev) => prev === current ? { ...current, channels: [channel, ...current.channels] } : prev);
      },
    } : undefined,
  };
}
