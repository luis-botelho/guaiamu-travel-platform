"use client";

import * as React from "react";
import { ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  initiallyExpanded = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  initiallyExpanded?: boolean;
}) {
  const [expanded, setExpanded] = React.useState(initiallyExpanded);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center" role="dialog" aria-modal="true">
      <button
        aria-label="Fechar painel"
        onClick={onClose}
        className="absolute inset-0 bg-deep-navy/45 backdrop-blur-[2px]"
      />
      <div
        className={cn(
          "relative z-10 flex w-full max-w-md flex-col rounded-t-sheet bg-white shadow-[0_-16px_48px_-12px_rgba(16,31,89,0.35)] transition-[max-height] duration-300 ease-out",
          expanded ? "max-h-[86vh]" : "max-h-[58vh]",
        )}
      >
        <div className="shrink-0 rounded-t-sheet bg-white px-4 pb-2 pt-2">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-deep-navy/15" />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-display text-headline-sm font-bold text-deep-navy">{title}</h2>
              {subtitle ? <p className="mt-0.5 text-body-sm text-deep-navy/55">{subtitle}</p> : null}
            </div>
            <div className="flex items-center gap-1">
              <button
                aria-label={expanded ? "Recolher painel" : "Expandir painel"}
                onClick={() => setExpanded((value) => !value)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-coastal-mist text-deep-navy transition hover:bg-primary-soft"
              >
                <ChevronDown className={cn("h-5 w-5 transition-transform", expanded && "rotate-180")} />
              </button>
              <button
                aria-label="Fechar"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-coastal-mist text-deep-navy transition hover:bg-primary-soft"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4">
          {children}
        </div>

        {footer ? <div className="shrink-0 border-t border-coastal-line bg-white px-4 py-3 pb-[calc(0.75rem+var(--safe-bottom))]">{footer}</div> : null}
      </div>
    </div>
  );
}
