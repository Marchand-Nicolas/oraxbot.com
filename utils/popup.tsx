import type { ReactNode } from "react";
import Image from "next/image";
import ActionModal from "../components/ui/ActionModal";
import { renderWithRoot, unmountRoot } from "./reactRoot";
import { t } from "./i18n";

export interface PopupButton {
  name: string;
  className?: string;
  action?: () => void;
}

export interface PopupData {
  close?: boolean;
  icon?: { src: string; height: number; width: number };
  content?: ReactNode;
  buttons?: PopupButton[];
  action?: () => void;
  customButtonName?: string;
}

export default function popup(
  title: string,
  description: ReactNode,
  type: string,
  datas: PopupData = {},
): void {
  if (typeof window === "undefined") return;
  const container = document.getElementById("popup");
  const close = () => unmountRoot(container);
  const buttons = datas.buttons ?? [{
    name: datas.customButtonName ?? t("common.okay"),
    action: datas.action,
    className: type === "error" && datas.customButtonName ? "dangerous" : "",
  }];
  renderWithRoot(
    <ActionModal
      title={<>{datas.icon && <Image {...datas.icon} alt="" />}{title}</>}
      description={<>{description}{datas.content}</>}
      onClose={datas.close ? close : undefined}
      actions={buttons.map((button) => ({
        label: button.name,
        variant: button.className?.includes("dangerous")
          ? "danger"
          : button.className?.includes("normal") ? "secondary" : "primary",
        onClick: () => {
          button.action?.();
          close();
        },
      }))}
    />,
    container,
  );
}
