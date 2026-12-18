import { useEffect, useRef, type ReactNode } from "react";
import { OraxPlusModalFrame } from "./OraxPlusSupportModal";
import styles from "../../styles/components/ui/OraxPlusSupportModal.module.css";
import { trackOraxPlusEvent, type OraxPlusOrigin } from "../../utils/oraxPlus";
import type { PlatformConfig } from "../../utils/platforms";
import type { OraxPlusPricing } from "../../utils/pricing";
import { t } from "../../utils/i18n";

export type OraxPlusPlan = "monthly" | "lifetime";

interface OraxPlusPaywallModalProps {
  title: string;
  description: ReactNode;
  origin: OraxPlusOrigin;
  guildId: string;
  groupId?: string | number;
  linkId?: string;
  platform?: PlatformConfig;
  pricing: OraxPlusPricing;
  voteLabel?: string;
  onVote?: () => void;
  onCheckout: (plan: OraxPlusPlan) => void;
  checkoutLabels?: Partial<Record<OraxPlusPlan, string>>;
  onClose: () => void;
}

export default function OraxPlusPaywallModal({
  title,
  description,
  origin,
  guildId,
  groupId,
  linkId,
  platform,
  pricing,
  voteLabel,
  onVote,
  onCheckout,
  checkoutLabels,
  onClose,
}: OraxPlusPaywallModalProps) {
  const tracked = useRef(false);
  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;
    trackOraxPlusEvent(
      "paywall_shown",
      { origin, guildId, groupId, linkId },
      platform,
    );
  }, [origin, guildId, groupId, linkId, platform]);

  const labels = {
    monthly:
      checkoutLabels?.monthly ??
      t("oraxPlus.subscribe", { price: pricing.monthly }),
    lifetime:
      checkoutLabels?.lifetime ??
      t("oraxPlus.lifetime", { price: pricing.lifetime }),
  };

  return (
    <OraxPlusModalFrame
      title={title}
      description={description}
      voteLabel={voteLabel}
      onVote={onVote}
      onClose={onClose}
    >
      {(["monthly", "lifetime"] as const).map((plan) => (
        <button
          key={plan}
          type="button"
          className={styles.checkoutButton}
          onClick={() => {
            onClose();
            onCheckout(plan);
          }}
        >
          {labels[plan]}
        </button>
      ))}
    </OraxPlusModalFrame>
  );
}
