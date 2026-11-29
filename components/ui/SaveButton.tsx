"use client";

import { Bookmark, Heart } from "lucide-react";
import { useApp } from "@/app/providers";
import { cn } from "@/lib/utils";

export function SaveButton({
  id,
  variant = "heart",
  className,
  label = "Salvar",
}: {
  id: string;
  variant?: "heart" | "bookmark";
  className?: string;
  label?: string;
}) {
  const { isSaved, toggleSave } = useApp();
  const active = isSaved(id);
  const Icon = variant === "heart" ? Heart : Bookmark;

  return (
    <button
      aria-label={active ? "Remover dos salvos" : label}
      aria-pressed={active}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleSave(id);
      }}
      className={cn(
        "flex items-center justify-center rounded-full bg-deep-navy/40 text-white backdrop-blur-md transition-all active:scale-90 focus-visible:ring-2 focus-visible:ring-guaiamu-blue",
        variant === "heart" ? "h-11 w-11" : "h-11 w-11",
        active && "bg-white text-coral-ink",
        className,
      )}
    >
      <Icon className={variant === "heart" ? "h-5 w-5" : "h-4 w-4"} fill={active ? "currentColor" : "none"} />
    </button>
  );
}
