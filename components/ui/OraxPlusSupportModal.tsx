import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "../../styles/components/ui/OraxPlusSupportModal.module.css";
import type { OraxPlusPricing } from "../../utils/pricing";
import type { OraxPlusCustomAmount } from "../../utils/oraxPlus";
import { t } from "../../utils/i18n";

export const ORAX_THANK_YOU_ROWS = [
  "Merci Thank you Gracias Danke Grazie Obrigado Arigato Kiitos Bedankt Merci Thank you Gracias Danke Grazie Obrigado",
  "Dziękuję Teşekkürler Spasibo Shukran Xie Xie Tack Mahalo Efcharisto Dziękuję Teşekkürler Spasibo Shukran Xie Xie Tack",
  "Gamsahamnida Cảm ơn Terima kasih Salamat Dhanyavaad Asante Děkuji Toda Gamsahamnida Cảm ơn Terima kasih Salamat Dhanyavaad",
  "Köszönöm Mulțumesc Takk Khob khun Hvala Paldies Ačiū Diolch Köszönöm Mulțumesc Takk Khob khun Hvala Paldies Ačiū",
] as const;

const MODAL_WORD_ROWS = Array.from(
  { length: 28 },
  (_, index) => ORAX_THANK_YOU_ROWS[index % ORAX_THANK_YOU_ROWS.length],
);

interface OraxPlusSupportModalProps {
  pricing: OraxPlusPricing;
  groupLimit: number;
  channelLimit: number;
  isActive: boolean;
  voteLabel?: string;
  showVoteButton?: boolean;
  showMonthlyButton?: boolean;
  showLifetimeButton?: boolean;
  onVote?: () => void;
  onCheckout: (
    plan: "monthly" | "lifetime",
    customAmount?: OraxPlusCustomAmount,
  ) => void;
  onClose: () => void;
}

function parseAmountToCents(raw: string): number | null {
  const normalized = raw.trim().replace(/\s+/g, "").replace(",", ".");
  if (!normalized || !/^\d+(\.\d{0,2})?$/.test(normalized)) return null;
  const parsed = Number.parseFloat(normalized);
  if (!Number.isFinite(parsed)) return null;
  return Math.round(parsed * 100);
}

function CheckIcon() {
  return (
    <svg
      className={styles.checkIcon}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 10.5l3.2 3.2L15 7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function OraxPlusSupportModal({
  pricing,
  groupLimit,
  channelLimit,
  isActive,
  voteLabel,
  showVoteButton = false,
  showMonthlyButton = true,
  showLifetimeButton = true,
  onVote,
  onCheckout,
  onClose,
}: OraxPlusSupportModalProps) {
  const [mounted, setMounted] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<"monthly" | "lifetime">(
    showMonthlyButton ? "monthly" : "lifetime",
  );
  const [selectionMode, setSelectionMode] = useState<"preset" | "custom">(
    "preset",
  );
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [customInput, setCustomInput] = useState("");
  const customInputRef = useRef<HTMLInputElement>(null);

  const plan: "monthly" | "lifetime" =
    showMonthlyButton && showLifetimeButton
      ? selectedPlan
      : showMonthlyButton
        ? "monthly"
        : "lifetime";

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function handleKeydown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeydown);
    return () => document.removeEventListener("keydown", handleKeydown);
  }, [onClose]);

  useEffect(() => {
    setSelectionMode("preset");
    setSelectedPresetIndex(0);
    setCustomInput("");
  }, [plan, pricing.currency]);

  if (!mounted) return null;

  const hasVote = Boolean(showVoteButton && voteLabel && onVote);
  const minCents =
    plan === "lifetime" ? pricing.lifetimeMinCents : pricing.monthlyMinCents;
  const maxCents =
    plan === "lifetime" ? pricing.lifetimeMaxCents : pricing.monthlyMaxCents;
  const presets =
    plan === "lifetime" ? pricing.lifetimePresets : pricing.monthlyPresets;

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
    onClose();
    onCheckout(plan, {
      amountCents: effectiveCents,
      currency: pricing.currency,
      aboveMinimum: effectiveCents > minCents,
    });
  }

  return createPortal(
    <div className={styles.overlay} role="presentation" onClick={onClose}>
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="orax-support-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.modalWords} aria-hidden="true">
          {MODAL_WORD_ROWS.map((row, index) => (
            <span key={index} className={styles.modalWordRow}>
              {row}
            </span>
          ))}
        </div>

        <button
          className={styles.closeButton}
          type="button"
          aria-label={t("common.close")}
          onClick={onClose}
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M5 5l10 10M15 5L5 15"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className={styles.modalScroll}>
          <div className={styles.body}>
            <div className={styles.leftColumn}>
              <div>
                <div className={styles.headerRow}>
                  <div className={styles.logoWrap} aria-hidden="true">
                    <img
                      src="/logoshadow.webp"
                      alt=""
                      className={styles.logo}
                      width={60}
                      height={60}
                    />
                  </div>
                  <h2 id="orax-support-modal-title" className={styles.title}>
                    {t("oraxPlus.supportTitle")}
                  </h2>
                </div>
                <p className={styles.intro}>
                  {t("oraxPlus.freeDescSupport")}{" "}
                  <a
                    href="https://docs.oraxbot.com/premium"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t("oraxPlus.learnMore")}
                  </a>
                </p>
              </div>

            <div className={styles.compareCard}>
              <p className={styles.benefitsHeading}>
                {t("oraxPlus.comparePlus")}
              </p>
              <ul className={styles.benefitsList}>
                <li className={styles.benefitItem}>
                  <span className={styles.benefitLabel}>
                    <span className={styles.checkBadge} aria-hidden="true">
                      <CheckIcon />
                    </span>
                    <span>{t("oraxPlus.compareGroups")}</span>
                  </span>
                  <span className={styles.upgradePill}>
                    <span className={styles.upgradeFrom}>
                      {isActive ? "2" : groupLimit}
                    </span>
                    <span className={styles.upgradeArrow} aria-hidden="true">
                      →
                    </span>
                    <span className={styles.upgradeTo}>100</span>
                  </span>
                </li>
                <li className={styles.benefitItem}>
                  <span className={styles.benefitLabel}>
                    <span className={styles.checkBadge} aria-hidden="true">
                      <CheckIcon />
                    </span>
                    <span>{t("oraxPlus.compareChannels")}</span>
                  </span>
                  <span className={styles.upgradePill}>
                    <span className={styles.upgradeFrom}>
                      {isActive ? "5" : channelLimit}
                    </span>
                    <span className={styles.upgradeArrow} aria-hidden="true">
                      →
                    </span>
                    <span className={styles.upgradeTo}>50</span>
                  </span>
                </li>
                <li className={styles.benefitItem}>
                  <span className={styles.benefitLabel}>
                    <span className={styles.checkBadge} aria-hidden="true">
                      <CheckIcon />
                    </span>
                    <span>{t("oraxPlus.compareTranslateResync")}</span>
                  </span>
                </li>
                <li className={styles.benefitItem}>
                  <span className={styles.benefitLabel}>
                    <span className={styles.checkBadge} aria-hidden="true">
                      <CheckIcon />
                    </span>
                    <span>{t("oraxPlus.compareImageModeration")}</span>
                  </span>
                </li>
                <li className={styles.benefitItem}>
                  <span className={styles.benefitLabel}>
                    <span className={styles.checkBadge} aria-hidden="true">
                      <CheckIcon />
                    </span>
                    <span>{t("oraxPlus.comparePriority")}</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.rightColumn}>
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
                  onClick={() => setSelectedPlan("monthly")}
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
                  onClick={() => setSelectedPlan("lifetime")}
                >
                  {t("oraxPlus.planLifetimeTab")}
                </button>
              </div>
            ) : (
              <p className={styles.singlePlanLabel}>
                {plan === "lifetime"
                  ? t("oraxPlus.upgradeToLifetime")
                  : t("oraxPlus.planMonthlyTab")}
              </p>
            )}

            <div className={styles.priceHero}>
              <span className={styles.priceHeroCaption}>
                {t("oraxPlus.chooseContribution")} ·{" "}
                {plan === "lifetime"
                  ? t("oraxPlus.minOnce", {
                      price: pricing.formatCents(minCents),
                    })
                  : t("oraxPlus.minPerMonth", {
                      price: pricing.formatCents(minCents),
                    })}
              </span>
              <div className={styles.priceHeroLine}>
                <span className={styles.priceHeroAmount}>{formattedAmount}</span>
                <span className={styles.priceHeroPeriod}>
                  {plan === "lifetime"
                    ? t("oraxPlus.onceLabel")
                    : t("oraxPlus.perMonthShort")}
                </span>
              </div>
              <p
                className={[
                  styles.impactNote,
                  aboveMinimum ? styles.impactNoteBoost : "",
                ].join(" ")}
              >
                {impactText}
              </p>
            </div>

            <div
              className={[
                styles.presetsGrid,
                presets.length >= 4 ? styles.presetsGrid4 : styles.presetsGrid3,
              ].join(" ")}
              role="radiogroup"
              aria-label={t("oraxPlus.chooseContribution")}
            >
              {presets.map((cents, index) => {
                const isSelected =
                  selectionMode === "preset" && selectedPresetIndex === index;
                return (
                  <button
                    key={`${plan}-${cents}`}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={[
                      styles.presetTile,
                      isSelected ? styles.presetTileSelected : "",
                    ].join(" ")}
                    onClick={() => {
                      setSelectionMode("preset");
                      setSelectedPresetIndex(index);
                    }}
                  >
                    <span className={styles.presetValue}>
                      {pricing.formatCents(cents)}
                    </span>
                    {index === 0 && (
                      <span className={styles.presetSub}>
                        {t("oraxPlus.minTag")}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {selectionMode === "custom" ? (
              <div className={styles.customFieldWrapper}>
                <label
                  className={styles.customField}
                  aria-label={t("oraxPlus.customAmountLabel")}
                >
                  <span className={styles.customSymbol}>
                    {pricing.currencySymbol}
                  </span>
                  <input
                    ref={customInputRef}
                    type="text"
                    inputMode="decimal"
                    className={styles.customInput}
                    value={customInput}
                    onChange={(event) => setCustomInput(event.target.value)}
                    placeholder={(minCents / 100).toFixed(2)}
                  />
                  {plan === "monthly" && (
                    <span className={styles.customUnit}>
                      {t("oraxPlus.perMonthShort")}
                    </span>
                  )}
                </label>
                {customError && (
                  <span className={styles.customError} role="alert">
                    {customError}
                  </span>
                )}
              </div>
            ) : (
              <button
                type="button"
                className={styles.customToggle}
                onClick={handleSelectCustom}
              >
                {t("oraxPlus.customAmountAction")}
              </button>
            )}

            <button
              type="button"
              className={styles.checkoutButton}
              onClick={handleCheckoutClick}
              disabled={!isAmountValid}
            >
              {plan === "lifetime"
                ? t("oraxPlus.supportLifetimeCta", { price: formattedAmount })
                : t("oraxPlus.supportMonthlyCta", { price: formattedAmount })}
            </button>

            {hasVote && (
              <div className={styles.voteRow}>
                <span className={styles.voteHint}>
                  {t("oraxPlus.freeVoteHint")}
                </span>
                <button
                  type="button"
                  className={styles.voteButton}
                  onClick={() => {
                    onClose();
                    onVote?.();
                  }}
                >
                  {voteLabel}
                </button>
              </div>
            )}
          </div>
        </div>

        <p className={styles.footnote}>
          {t("oraxPlus.footnotePrefix")}
          <a href="mailto:support@oraxbot.com">{t("oraxPlus.footnoteLink")}</a>
          {t("oraxPlus.footnoteSuffix")}
        </p>
        </div>
      </section>
    </div>,
    document.body,
  );
}
