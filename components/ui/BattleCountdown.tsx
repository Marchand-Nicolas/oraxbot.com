import { useEffect, useState } from "react";
import styles from "../../styles/components/BattleCountdown.module.css";

interface Unit {
  key: string;
  value: number;
  label: string;
  minDigits: number;
}

interface BattleCountdownProps {
  /** ISO date the countdown runs to. */
  target: string;
  labels: { days: string; hours: string; minutes: string; seconds: string };
  ariaLabel: string;
  /** Called once when the countdown reaches zero. */
  onEnd?: () => void;
}

interface DigitState {
  current: number;
  previous: number;
  change: number;
}

/**
 * Shows `digit`; on change, the new value slides in from the top while the
 * previous one slides out at the bottom (always the same direction, so
 * 0 → 9 wrap-arounds look identical to any other tick).
 */
function RollingDigit({ digit }: { digit: number }) {
  const [state, setState] = useState<DigitState>({
    current: digit,
    previous: digit,
    change: 0,
  });

  useEffect(() => {
    setState((s) =>
      s.current === digit
        ? s
        : { current: digit, previous: s.current, change: s.change + 1 },
    );
  }, [digit]);

  return (
    <span className={styles.digit} aria-hidden="true">
      <span
        key={state.change}
        className={`${styles.reel} ${state.change > 0 ? styles.rolling : ""}`}
      >
        <span className={styles.digitFace}>{state.current}</span>
        <span className={styles.digitFace}>{state.previous}</span>
      </span>
    </span>
  );
}

function splitDigits(value: number, minDigits: number): number[] {
  return String(value).padStart(minDigits, "0").split("").map(Number);
}

export default function BattleCountdown({
  target,
  labels,
  ariaLabel,
  onEnd,
}: BattleCountdownProps) {
  const targetMs = new Date(target).getTime();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const current = Date.now();
      setNow(current);
      if (current >= targetMs) return;
      timer = setTimeout(tick, 1000 - (current % 1000) + 5);
    };
    tick();
    return () => clearTimeout(timer);
  }, [targetMs]);

  const remaining = now == null ? null : Math.max(0, targetMs - now);

  useEffect(() => {
    if (remaining === 0) onEnd?.();
  }, [remaining, onEnd]);

  const totalSeconds = Math.floor((remaining ?? 0) / 1000);
  const units: Unit[] = [
    { key: "d", value: Math.floor(totalSeconds / 86_400), label: labels.days, minDigits: 2 },
    { key: "h", value: Math.floor((totalSeconds % 86_400) / 3600), label: labels.hours, minDigits: 2 },
    { key: "m", value: Math.floor((totalSeconds % 3600) / 60), label: labels.minutes, minDigits: 2 },
    { key: "s", value: totalSeconds % 60, label: labels.seconds, minDigits: 2 },
  ];

  return (
    <div
      className={`${styles.countdown} ${remaining == null ? styles.pending : ""}`}
      role="timer"
      aria-label={ariaLabel}
    >
      {units.map((unit, index) => (
        <div key={unit.key} className={styles.group}>
          {index > 0 && <span className={styles.separator} aria-hidden="true">:</span>}
          <div className={`${styles.unit} ${unit.key === "s" ? styles.seconds : ""}`}>
            <div className={styles.digits}>
              {splitDigits(unit.value, unit.minDigits).map((digit, i, all) => (
                <RollingDigit key={all.length - i} digit={digit} />
              ))}
            </div>
            <span className={styles.label}>{unit.label}</span>
          </div>
        </div>
      ))}
      <span className={styles.srOnly}>
        {`${units[0]!.value} ${labels.days}, ${units[1]!.value} ${labels.hours}, ${units[2]!.value} ${labels.minutes}`}
      </span>
    </div>
  );
}
