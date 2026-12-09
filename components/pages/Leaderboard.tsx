import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Header from "../Header";
import Footer from "../Footer";
import GuildIcon from "../GuildIcon";
import LocalizedHead from "../LocalizedHead";
import BattleCountdown from "../ui/BattleCountdown";
import styles from "../../styles/Leaderboard.module.css";
import config from "../../utils/config.json";
import { createTranslator, type LanguageCode } from "../../utils/i18n";
import type {
  BattleLeaderboardGroup,
  BattleLeaderboardResponse,
} from "../../types";

const DOCS_URL = "https://docs.oraxbot.com/features/group-battle";
const MEDALS = ["🥇", "🥈", "🥉"];
const REFRESH_INTERVAL_MS = 5_000;
const HIGHLIGHT_MS = 2_500;

type Movement = "up" | "down" | "score" | "new";

function diffGroups(
  previous: BattleLeaderboardGroup[],
  next: BattleLeaderboardGroup[],
): Record<string, Movement> {
  const before = new Map(previous.map((g) => [g.id, g]));
  const changes: Record<string, Movement> = {};
  for (const group of next) {
    const old = before.get(group.id);
    if (!old) changes[group.id] = "new";
    else if (group.rank < old.rank) changes[group.id] = "up";
    else if (group.rank > old.rank) changes[group.id] = "down";
    else if (group.score !== old.score) changes[group.id] = "score";
  }
  return changes;
}

/** Smoothly counts from the previously displayed value to `value`. */
function AnimatedNumber({
  value,
  format,
}: {
  value: number;
  format: (n: number) => string;
}) {
  const [shown, setShown] = useState(value);
  const shownRef = useRef(value);

  useEffect(() => {
    const from = shownRef.current;
    if (from === value) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      shownRef.current = value;
      setShown(value);
      return;
    }
    const start = performance.now();
    const duration = 800;
    let frame = 0;
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = from + (value - from) * eased;
      shownRef.current = current;
      setShown(current);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{format(shown)}</>;
}

function pct(value: number): string {
  return `${Math.round(value * 100)}%`;
}

interface LeaderboardProps {
  lang: LanguageCode;
}

export default function Leaderboard({ lang }: LeaderboardProps) {
  const t = useMemo(() => createTranslator(lang), [lang]);
  const numberFormat = useMemo(
    () => new Intl.NumberFormat(lang, { maximumFractionDigits: 0 }),
    [lang],
  );
  const [data, setData] = useState<BattleLeaderboardResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [movements, setMovements] = useState<Record<string, Movement>>({});
  const groupsRef = useRef<BattleLeaderboardGroup[] | null>(null);
  const inFlightRef = useRef(false);
  const highlightTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const load = useCallback(
    async ({ silent = false } = {}) => {
      if (inFlightRef.current) return;
      inFlightRef.current = true;
      if (!silent) setIsLoading(true);
      try {
        const res = await fetch(
          `${config.apiV2}battle_leaderboard?season=current&limit=50`,
          { cache: "no-store" },
        );
        if (!res.ok)
          throw new Error(`Failed to load leaderboard (status ${res.status})`);
        const json: BattleLeaderboardResponse = await res.json();
        if (!json.result) throw new Error("Invalid leaderboard response");
        const previous = groupsRef.current;
        if (previous) {
          const changes = diffGroups(previous, json.groups);
          if (Object.keys(changes).length) {
            setMovements(changes);
            if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
            highlightTimerRef.current = setTimeout(
              () => setMovements({}),
              HIGHLIGHT_MS,
            );
          }
        }
        groupsRef.current = json.groups;
        setData(json);
        setError("");
      } catch (e) {
        console.error(e);
        if (!silent) setError(t("leaderboard.loadError"));
      } finally {
        inFlightRef.current = false;
        if (!silent) setIsLoading(false);
      }
    },
    [t],
  );

  useEffect(() => {
    load();
    let timer: ReturnType<typeof setInterval> | null = null;
    const start = () => {
      if (timer) return;
      timer = setInterval(() => load({ silent: true }), REFRESH_INTERVAL_MS);
    };
    const stop = () => {
      if (timer) clearInterval(timer);
      timer = null;
    };
    const onVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        load({ silent: true });
        start();
      }
    };
    if (!document.hidden) start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
    };
  }, [load]);

  const seasonLabel = useMemo(() => {
    if (!data) return "";
    const label = new Intl.DateTimeFormat(lang, {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(data.starts_at));
    return label.charAt(0).toUpperCase() + label.slice(1);
  }, [data, lang]);

  const countdownLabels = useMemo(
    () => ({
      days: t("leaderboard.countdown.days"),
      hours: t("leaderboard.countdown.hours"),
      minutes: t("leaderboard.countdown.minutes"),
      seconds: t("leaderboard.countdown.seconds"),
    }),
    [t],
  );
  const reloadOnEnd = useCallback(() => {
    setTimeout(() => load({ silent: true }), 2000);
  }, [load]);

  const formatPoints = useCallback(
    (n: number) =>
      t("leaderboard.points", { points: numberFormat.format(Math.round(n)) }),
    [t, numberFormat],
  );

  const movementClass = (id: string) => {
    const movement = movements[id];
    if (!movement) return "";
    if (movement === "up" || movement === "new") return styles.movedUp;
    if (movement === "down") return styles.movedDown;
    return styles.scored;
  };

  const movementArrow = (id: string) => {
    const movement = movements[id];
    if (movement === "up") {
      return (
        <span className={`${styles.arrow} ${styles.arrowUp}`} title={t("leaderboard.movedUp")}>
          ▲
        </span>
      );
    }
    if (movement === "down") {
      return (
        <span className={`${styles.arrow} ${styles.arrowDown}`} title={t("leaderboard.movedDown")}>
          ▼
        </span>
      );
    }
    return null;
  };

  const groups = data?.groups ?? [];
  const podium = groups.slice(0, 3);
  const rest = groups.slice(3);

  const renderIcons = (group: BattleLeaderboardGroup, size: "lg" | "sm") => {
    const iconClass = size === "lg" ? styles.podiumIcon : styles.rowIcon;
    const maxSlots = size === "lg" ? 4 : 3;
    const servers =
      group.servers ??
      group.server_icons.map((icon) => ({ name: "", icon }));
    const total = Math.max(group.server_count ?? 0, servers.length);
    const shownCount = total > maxSlots ? maxSlots - 1 : Math.min(total, maxSlots);
    const shown = servers.slice(0, shownCount);
    while (shown.length < shownCount) shown.push({ name: "", icon: null });
    const remaining = total - shownCount;
    if (total === 0) {
      return <GuildIcon iconUrl={null} name={group.name} className={iconClass} />;
    }
    return (
      <div className={size === "lg" ? styles.podiumIcons : styles.rowIcons}>
        {shown.map((server, index) => (
          <GuildIcon
            key={`${group.id}-${index}`}
            iconUrl={server.icon}
            name={server.name || group.name}
            alt={server.name}
            className={iconClass}
          />
        ))}
        {remaining > 0 && (
          <span
            className={`${iconClass} ${styles.moreIcon}`}
            title={t("leaderboard.moreServers", { count: remaining })}
          >
            +{remaining}
          </span>
        )}
      </div>
    );
  };

  const boostBadge = (group: BattleLeaderboardGroup) =>
    group.active_boosts > 0 ? (
      <span
        className={styles.boost}
        title={t("leaderboard.boostTooltip", {
          bonus: pct(group.active_boosts * 0.1),
        })}
      >
        ⚡ +{pct(group.active_boosts * 0.1)}
      </span>
    ) : null;

  return (
    <>
      <LocalizedHead
        lang={lang}
        path="/leaderboard"
        title={t("leaderboard.metaTitle")}
        description={t("leaderboard.metaDescription")}
        keywords={t("leaderboard.metaKeywords")}
        imageAlt={t("leaderboard.ogImageAlt")}
      />
      <Header theme="dark" lang={lang} />
      <main className={styles.main}>
        <section className={styles.header}>
          <h1 className={styles.title}>⚔️ {t("leaderboard.pageTitle")}</h1>
          <p className={styles.subtitle}>{t("leaderboard.pageSubtitle")}</p>

          {data && (
            <p className={styles.seasonInfo}>
              <strong>{seasonLabel}</strong>
              {" · "}
              {data.finished
                ? t("leaderboard.seasonEnded")
                : t("leaderboard.endsIn")}
            </p>
          )}
          {data && !data.finished && (
            <BattleCountdown
              target={data.ends_at}
              labels={countdownLabels}
              ariaLabel={t("leaderboard.countdown.aria")}
              onEnd={reloadOnEnd}
            />
          )}
        </section>

        {isLoading && !data && (
          <p className={styles.status}>{t("leaderboard.loading")}</p>
        )}
        {error && <p className={styles.error}>{error}</p>}

        {data && groups.length === 0 && !error && (
          <p className={styles.status}>{t("leaderboard.empty")}</p>
        )}

        {podium.length > 0 && (
          <section className={styles.podium}>
            {podium.map((group) => (
              <article
                key={group.id}
                className={`${styles.podiumCard} ${styles[`rank${group.rank}`] ?? ""} ${movementClass(group.id)}`}
              >
                {movementArrow(group.id)}
                <span className={styles.medal}>{MEDALS[group.rank - 1]}</span>
                {renderIcons(group, "lg")}
                <h2 className={styles.podiumName}>{group.name}</h2>
                <p className={styles.podiumScore}>
                  <AnimatedNumber value={group.score} format={formatPoints} />
                </p>
                <p className={styles.meta}>
                  {t("leaderboard.authors", { count: group.unique_authors })}
                  {" · "}
                  {t("leaderboard.bonus", { bonus: pct(group.total_bonus) })}
                </p>
                {boostBadge(group)}
              </article>
            ))}
          </section>
        )}

        {rest.length > 0 && (
          <ol className={styles.list} start={4}>
            {rest.map((group) => (
              <li key={group.id} className={`${styles.row} ${movementClass(group.id)}`}>
                <span className={styles.rank}>
                  #{group.rank}
                  {movementArrow(group.id)}
                </span>
                {renderIcons(group, "sm")}
                <div className={styles.rowInfo}>
                  <span className={styles.rowName}>{group.name}</span>
                  <span className={styles.meta}>
                    {t("leaderboard.authors", { count: group.unique_authors })}
                    {" · "}
                    {t("leaderboard.bonus", { bonus: pct(group.total_bonus) })}
                  </span>
                </div>
                {boostBadge(group)}
                <span className={styles.rowScore}>
                  <AnimatedNumber value={group.score} format={formatPoints} />
                </span>
              </li>
            ))}
          </ol>
        )}

        <section className={styles.howTo}>
          <h2>{t("leaderboard.howToTitle")}</h2>
          <ul>
            <li>💬 {t("leaderboard.howToChat")}</li>
            <li>👥 {t("leaderboard.howToDiversity")}</li>
            <li>⚡ {t("leaderboard.howToVote")}</li>
            <li>📅 {t("leaderboard.howToSeason")}</li>
          </ul>
          <p className={styles.howToCta}>
            {t("leaderboard.useCommand")}{" "}
            <a
              href={DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.docsLink}
            >
              {t("leaderboard.learnMore")}
            </a>
          </p>
        </section>
      </main>
      <Footer theme="dark" lang={lang} />
    </>
  );
}
