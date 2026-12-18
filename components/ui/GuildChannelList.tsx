import type { useGuildChannels } from "../../hooks/useGuildChannels";
import type { Channel } from "../../types";
import { t } from "../../utils/i18n";
import ChannelCreator from "./ChannelCreator";
import ChannelIcon from "./icons/ChannelIcon";
import SearchableList from "./SearchableList";

interface Props {
  source: ReturnType<typeof useGuildChannels>;
  onSelect: (channel: Channel) => void;
  pendingKey?: string | null;
  minItemsForSearch?: number;
}

export default function GuildChannelList({ source, onSelect, pendingKey, minItemsForSearch }: Props) {
  if (source.failed) return <p role="alert">{t("createGroup.channelLoadFailedDesc")}</p>;
  return (
    <>
      <SearchableList
        searchAction={source.creation && (
          <ChannelCreator creation={source.creation} onSelect={onSelect} disabled={!!pendingKey} />
        )}
        key={source.channels.length}
        items={source.channels}
        getKey={(channel) => channel.id}
        getLabel={(channel) => channel.name}
        renderIcon={(channel) => <ChannelIcon type={channel.type} />}
        onSelect={onSelect}
        loading={source.loading}
        loadingText={t("join.loadingChannels")}
        pendingKey={source.creation?.creating ? "creating" : pendingKey}
        minItemsForSearch={minItemsForSearch}
        searchPlaceholder={t("join.searchChannels")}
        emptyText={t("join.noChannelAvailable")}
        noResultsText={t("join.noChannelMatches")}
        clearSearchLabel={t("join.clearSearch")}
        autoFocus
      />
    </>
  );
}
