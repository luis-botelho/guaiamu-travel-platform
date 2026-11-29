"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useOverlayA11y } from "@/components/ui/useOverlayA11y";

export function Drawer({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  const panelRef = React.useRef<HTMLDivElement>(null);
  const titleId = useOverlayA11y({ open, onClose, panelRef });

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-deep-navy/40 backdrop-blur-[2px]"
      />
      <div className="relative z-10 h-full w-full max-w-md">
        <div
          ref={panelRef}
          tabIndex={-1}
          className={cn(
            "absolute right-0 top-0 flex h-full w-[86%] max-w-sm animate-fade-up flex-col bg-white shadow-2xl",
          )}
        >
          <div className="flex items-center justify-between border-b border-coastal-line px-5 py-4 pt-[calc(1rem+var(--safe-top))]">
            <h2 id={titleId} className="font-display text-headline-sm font-bold text-deep-navy">
              {title}
            </h2>
            <button
              type="button"
              aria-label="Fechar"
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-coastal-mist text-deep-navy focus-visible:ring-2 focus-visible:ring-guaiamu-blue"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-5">{children}</div>
        </div>
      </div>
    </div>
  );
}
