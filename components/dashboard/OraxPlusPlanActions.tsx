import { useEffect, useRef, useState } from "react";
import styles from "../../styles/Dashboard.module.css";
import type { OraxPlusPricing } from "../../utils/pricing";
import { trackOraxPlusDashboard, type OraxPlusCustomAmount } from "../../utils/oraxPlus";
import { t } from "../../utils/i18n";

export interface OraxPlusPlanActionsProps {
  pricing: OraxPlusPricing;
  voteLabel?: string;
  showVoteButton?: boolean;
  showMonthlyButton?: boolean;
  showLifetimeButton?: boolean;
  onVote?: () => void;
  onCheckout: (
    plan: "monthly" | "lifetime",
    customAmount?: OraxPlusCustomAmount,
  ) => void;
}

function parseAmountToCents(raw: string): number | null {
  const normalized = raw.trim().replace(/\s+/g, "").replace(",", ".");
  if (!normalized || !/^\d+(\.\d{0,2})?$/.test(normalized)) return null;
  const parsed = Number.parseFloat(normalized);
  if (!Number.isFinite(parsed)) return null;
  return Math.round(parsed * 100);
}

export default function OraxPlusPlanActions({
  pricing,
  voteLabel,
  showVoteButton = true,
  showMonthlyButton = true,
  showLifetimeButton = true,
  onVote,
  onCheckout,
}: OraxPlusPlanActionsProps) {
  const hasVote = Boolean(showVoteButton && voteLabel && onVote);
  const hasPaid = showMonthlyButton || showLifetimeButton;

  const [selectedPlan, setSelectedPlan] = useState<"monthly" | "lifetime">(
    showMonthlyButton ? "monthly" : "lifetime",
  );
  const plan: "monthly" | "lifetime" =
    showMonthlyButton && showLifetimeButton
      ? selectedPlan
      : showMonthlyButton
        ? "monthly"
        : "lifetime";

  function selectPlan(plan: "monthly" | "lifetime") {
    setSelectedPlan(plan);
    void trackOraxPlusDashboard({ event: "plan_selected", plan });
  }

  const minCents =
    plan === "lifetime" ? pricing.lifetimeMinCents : pricing.monthlyMinCents;
  const maxCents =
    plan === "lifetime" ? pricing.lifetimeMaxCents : pricing.monthlyMaxCents;
  const presets =
    plan === "lifetime" ? pricing.lifetimePresets : pricing.monthlyPresets;

  const [selectionMode, setSelectionMode] = useState<"preset" | "custom">(
    "preset",
  );
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [customInput, setCustomInput] = useState("");
  const customInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSelectionMode("preset");
    setSelectedPresetIndex(0);
    setCustomInput("");
  }, [plan, pricing.currency]);

  if (!hasVote && !hasPaid) return null;

  if (!hasPaid) {
    return (
      <div className={styles.planActions}>
        <button
          type="button"
          className={styles.secondaryButton}
          onClick={onVote}
        >
          {voteLabel}
        </button>
      </div>
    );
  }

  const presetCents = presets[selectedPresetIndex] ?? minCents;
  const parsedCustomCents =
    selectionMode === "custom" ? parseAmountToCents(customInput) : null;
  const effectiveCents =
    selectionMode === "custom" ? parsedCustomCents : presetCents;

  let customError: string | null = null;
  if (selectionMode === "custom" && customInput.trim() !== "") {
    if (parsedCustomCents === null) {
      customError = t("oraxPlus.customAmountInvalid");
    } else if (parsedCustomCents < minCents) {
      customError = t("oraxPlus.customAmountTooLow", {
        min: pricing.formatCents(minCents),
      });
    } else if (parsedCustomCents > maxCents) {
      customError = t("oraxPlus.customAmountTooHigh", {
        max: pricing.formatCents(maxCents),
      });
    }
  }

  const isAmountValid =
    effectiveCents !== null &&
    effectiveCents >= minCents &&
    effectiveCents <= maxCents;

  const displayCents = isAmountValid ? effectiveCents : minCents;
  const formattedAmount = pricing.formatCents(displayCents);
  const aboveMinimum = displayCents > minCents;

  const midThreshold = presets[1] ?? minCents;
  const impactText =
    plan === "lifetime"
      ? !aboveMinimum
        ? t("oraxPlus.impactLifetimeMin")
        : displayCents <= midThreshold
          ? t("oraxPlus.impactLifetimeBoost")
          : t("oraxPlus.impactLifetimeSuper")
      : !aboveMinimum
        ? t("oraxPlus.impactMonthlyMin")
        : displayCents <= midThreshold
          ? t("oraxPlus.impactMonthlyBoost")
          : t("oraxPlus.impactMonthlySuper");

  function handleSelectCustom() {
    setSelectionMode("custom");
    if (!customInput) {
      const suggested = presets[2] ?? presets[1] ?? minCents;
      setCustomInput(
        suggested % 100 === 0
          ? String(suggested / 100)
          : (suggested / 100).toFixed(2),
      );
    }
    window.setTimeout(() => {
      customInputRef.current?.focus();
      customInputRef.current?.select();
    }, 0);
  }

  function handleCheckoutClick() {
    if (!isAmountValid || effectiveCents === null) return;
    onCheckout(plan, {
      amountCents: effectiveCents,
      currency: pricing.currency,
      aboveMinimum: effectiveCents > minCents,
    });
  }

  return (
    <div className={styles.supportPicker}>
      <div className={styles.supportPickerTop}>
        <div className={styles.supportPickerLabelGroup}>
          <span className={styles.supportPickerLabel}>
            {t("oraxPlus.chooseContribution")}
          </span>
          <span className={styles.supportPickerMinHint}>
            {plan === "lifetime"
              ? t("oraxPlus.minOnce", { price: pricing.formatCents(minCents) })
              : t("oraxPlus.minPerMonth", {
                  price: pricing.formatCents(minCents),
                })}
          </span>
        </div>

        {showMonthlyButton && showLifetimeButton ? (
          <div
            className={styles.planToggle}
            role="tablist"
            aria-label={t("oraxPlus.billingCycle")}
          >
            <button
              type="button"
              role="tab"
              aria-selected={plan === "monthly"}
              className={[
                styles.planToggleOption,
                plan === "monthly" ? styles.planToggleActive : "",
              ].join(" ")}
              onClick={() => selectPlan("monthly")}
            >
              {t("oraxPlus.planMonthlyTab")}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={plan === "lifetime"}
              className={[
                styles.planToggleOption,
                plan === "lifetime" ? styles.planToggleActive : "",
              ].join(" ")}
              onClick={() => selectPlan("lifetime")}
            >
              {t("oraxPlus.planLifetimeTab")}
            </button>
          </div>
        ) : (
          <span className={styles.planSingleTag}>
            {plan === "lifetime"
              ? t("oraxPlus.upgradeToLifetime")
              : t("oraxPlus.planMonthlyTab")}
          </span>
        )}
      </div>

      <div
        className={styles.amountPresets}
        role="radiogroup"
        aria-label={t("oraxPlus.chooseContribution")}
      >
        {presets.map((cents, index) => {
          const isSelected =
            selectionMode === "preset" && selectedPresetIndex === index;
          const isMin = index === 0;
          return (
            <button
              key={`${plan}-${cents}`}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={[
                styles.amountPill,
                isSelected ? styles.amountPillSelected : "",
              ].join(" ")}
              onClick={() => {
                setSelectionMode("preset");
                setSelectedPresetIndex(index);
              }}
            >
              <span className={styles.amountPillValue}>
                {pricing.formatCents(cents)}
              </span>
              {isMin && (
                <span className={styles.amountPillSub}>
                  {t("oraxPlus.minTag")}
                </span>
              )}
            </button>
          );
        })}
        <button
          type="button"
          role="radio"
          aria-checked={selectionMode === "custom"}
          className={[
            styles.amountPill,
            selectionMode === "custom" ? styles.amountPillSelected : "",
          ].join(" ")}
          onClick={handleSelectCustom}
        >
          <span className={styles.amountPillValue}>
            {t("oraxPlus.customAmountButton")}
          </span>
        </button>
      </div>

      {selectionMode === "custom" && (
        <div className={styles.customAmountRow}>
          <label
            className={styles.customAmountField}
            aria-label={t("oraxPlus.customAmountLabel")}
          >
            <span className={styles.customAmountSymbol}>
              {pricing.currencySymbol}
            </span>
            <input
              ref={customInputRef}
              type="text"
              inputMode="decimal"
              className={styles.customAmountInput}
              value={customInput}
              onChange={(event) => setCustomInput(event.target.value)}
              placeholder={(minCents / 100).toFixed(2)}
            />
            {plan === "monthly" && (
              <span className={styles.customAmountUnit}>
                {t("oraxPlus.perMonthShort")}
              </span>
            )}
          </label>
          {customError && (
            <span className={styles.customAmountError} role="alert">
              {customError}
            </span>
          )}
        </div>
      )}

      <p
        className={[
          styles.supportImpactNote,
          aboveMinimum ? styles.supportImpactBoost : "",
        ].join(" ")}
      >
        {impactText}
      </p>

      <div className={styles.supportActionRow}>
        <button
          type="button"
          className={styles.supportPrimaryButton}
          onClick={handleCheckoutClick}
          disabled={!isAmountValid}
        >
          {plan === "lifetime"
            ? t("oraxPlus.supportLifetimeCta", { price: formattedAmount })
            : t("oraxPlus.supportMonthlyCta", { price: formattedAmount })}
        </button>

        {hasVote && (
          <div className={styles.voteAlternative}>
            <span className={styles.voteAlternativeHint}>
              {t("oraxPlus.freeVoteHint")}
            </span>
            <button
              type="button"
              className={styles.voteInlineButton}
              onClick={onVote}
            >
              {voteLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
