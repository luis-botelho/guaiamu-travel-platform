"use client";

import * as React from "react";
import { BedDouble, Fish, Mountain, Sailboat, Utensils, Waves } from "lucide-react";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

const ICONS = {
  lanchas: Sailboat,
  praias: Waves,
  gastronomia: Utensils,
  pousadas: BedDouble,
  trilhas: Mountain,
  mergulho: Fish,
} as const;

export const CATEGORY_OPTIONS: Array<{ id: Category | "todos"; label: string; icon: React.ElementType }> = [
  { id: "praias", label: "Praias", icon: ICONS.praias },
  { id: "lanchas", label: "Passeios de Barco", icon: ICONS.lanchas },
  { id: "gastronomia", label: "Restaurantes", icon: ICONS.gastronomia },
  { id: "pousadas", label: "Pousadas & Hotéis", icon: ICONS.pousadas },
  { id: "trilhas", label: "Trilhas", icon: ICONS.trilhas },
  { id: "mergulho", label: "Aventura & Mergulho", icon: ICONS.mergulho },
];

export function CategoryChips({
  value,
  onChange,
  includeAll = false,
}: {
  value: Category | "todos" | null;
  onChange: (category: Category | "todos" | null) => void;
  includeAll?: boolean;
}) {
  const options = includeAll ? [{ id: "todos" as const, label: "Todos", icon: Waves }, ...CATEGORY_OPTIONS] : CATEGORY_OPTIONS;

  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      {options.map((option) => {
        const active = value === option.id;
        return (
          <button
            key={option.id}
            onClick={() => onChange(active ? null : option.id)}
            className={cn(
              "guaiamu-chip border",
              active
                ? "border-guaiamu-blue bg-guaiamu-blue text-white shadow-float"
                : "border-coastal-line bg-white text-deep-navy/70 hover:bg-primary-soft",
            )}
          >
            <option.icon className="h-3.5 w-3.5" />
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
