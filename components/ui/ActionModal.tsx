import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { t } from "../../utils/i18n";
import styles from "../../styles/components/ui/ActionModal.module.css";

export interface ActionModalAction {
  label: string;
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
  onClick: () => void;
}

interface ActionModalProps {
  title: ReactNode;
  description: ReactNode;
  actions: ActionModalAction[];
  onClose?: () => void;
  busy?: boolean;
}

export default function ActionModal({
  title,
  description,
  actions,
  onClose,
  busy = false,
}: ActionModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    node.querySelector<HTMLInputElement>("input:not(:disabled)")?.focus();
    return () => node.close();
  }, []);

  if (typeof document === "undefined") return null;

  return createPortal(
    <dialog
      ref={dialog}
      className={styles.overlay}
      aria-labelledby={titleId}
      aria-busy={busy}
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose?.();
      }}
      onClick={(event) => {
        if (!busy && event.target === event.currentTarget) onClose?.();
      }}
    >
      <section className={styles.modal}>
        {onClose && (
          <button type="button" className={styles.closeButton} disabled={busy}
            aria-label={t("common.close")} onClick={onClose}>
            ×
          </button>
        )}
        <h2 id={titleId} aria-live="polite">{title}</h2>
        <div className={styles.description}>{description}</div>
        <div className={styles.actions}>
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              className={`${styles.actionButton} ${styles[action.variant || "secondary"]}`}
              disabled={busy || action.disabled}
              onClick={action.onClick}
            >
              {action.label}
            </button>
          ))}
        </div>
      </section>
    </dialog>,
    document.body,
  );
}
