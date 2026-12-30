"use client";

import * as React from "react";

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

let openOverlays = 0;
let previousBodyOverflow = "";
const overlayStack: string[] = [];

function inertSiblings(panel: HTMLElement) {
  const changed: Array<{ el: HTMLElement; prev: string | null }> = [];
  let current: HTMLElement | null = panel;
  while (current && current !== document.body) {
    const parent: HTMLElement | null = current.parentElement;
    if (!parent) break;
    Array.from(parent.children).forEach((node) => {
      if (!(node instanceof HTMLElement) || node === current || node.contains(panel)) return;
      changed.push({ el: node, prev: node.getAttribute("inert") });
      node.setAttribute("inert", "");
    });
    current = parent;
  }
  return () => {
    changed.forEach(({ el, prev }) => {
      if (prev === null) el.removeAttribute("inert");
      else el.setAttribute("inert", prev);
    });
  };
}

/**
 * Contrato comum de acessibilidade para BottomSheet e Drawer:
 * título associado, foco inicial, armadilha de foco, Escape, retorno ao gatilho
 * e travamento do scroll do body. Não altera a API pública dos componentes.
 */
export function useOverlayA11y({
  open,
  onClose,
  panelRef,
  initialFocusRef,
}: {
  open: boolean;
  onClose: () => void;
  panelRef: React.RefObject<HTMLElement | null>;
  /** Contêiner rolável do conteúdo, quando existir, para foco inicial acessível por teclado. */
  initialFocusRef?: React.RefObject<HTMLElement | null>;
}) {
  const titleId = React.useId();
  const onCloseRef = React.useRef(onClose);
  React.useEffect(() => { onCloseRef.current = onClose; }, [onClose]);

  React.useEffect(() => {
    if (!open) return;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTarget = initialFocusRef?.current ?? panelRef.current;
    focusTarget?.focus({ preventScroll: true });
    return () => {
      if (trigger && document.contains(trigger)) trigger.focus({ preventScroll: true });
    };
  }, [open, panelRef, initialFocusRef]);

  React.useEffect(() => {
    if (!open) return;
    overlayStack.push(titleId);
    if (openOverlays === 0) {
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }
    openOverlays += 1;
    const panel = panelRef.current;
    const restoreInert = panel ? inertSiblings(panel) : () => undefined;
    return () => {
      restoreInert();
      const idx = overlayStack.lastIndexOf(titleId);
      if (idx >= 0) overlayStack.splice(idx, 1);
      openOverlays = Math.max(0, openOverlays - 1);
      if (openOverlays === 0) document.body.style.overflow = previousBodyOverflow;
    };
  }, [open, panelRef, titleId]);

  React.useEffect(() => {
    if (!open) return;
    const isTop = () => overlayStack[overlayStack.length - 1] === titleId;
    const onKeyDown = (event: KeyboardEvent) => {
      if (!isTop()) return;
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.getClientRects().length > 0 && element.tabIndex !== -1,
      );

      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus({ preventScroll: true });
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === panel || !panel.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [open, panelRef, titleId]);

  return titleId;
}
