"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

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
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex justify-center" role="dialog" aria-modal="true">
      <button aria-label="Fechar menu" onClick={onClose} className="absolute inset-0 bg-deep-navy/40 backdrop-blur-[2px]" />
      <div className="relative z-10 h-full w-full max-w-md">
        <div className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm animate-fade-up flex-col bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-coastal-line px-5 py-4 pt-[calc(1rem+var(--safe-top))]">
            <h2 className="font-display text-headline-sm font-bold text-deep-navy">{title}</h2>
            <button
              aria-label="Fechar"
              onClick={onClose}
              className={cn("flex h-9 w-9 items-center justify-center rounded-full bg-coastal-mist text-deep-navy")}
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
