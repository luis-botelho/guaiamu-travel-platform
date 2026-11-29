"use client";

import * as React from "react";
import { Anchor, Check, Sailboat, SlidersHorizontal, Waves } from "lucide-react";
import { useApp } from "@/app/providers";
import { AMENITIES, filterExperiences } from "@/lib/data";
import type { NauticalFilters } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { cn } from "@/lib/utils";

const FEET_OPTIONS: Array<{ label: string; note: string; value: [number, number] }> = [
  { label: "Até 24 pés", note: "Ágil & econômica", value: [15, 24] },
  { label: "25 a 32 pés", note: "Mais procuradas", value: [25, 32] },
  { label: "33 a 40 pés", note: "Premium & espaçosa", value: [33, 40] },
  { label: "40+ pés", note: "Iates & superlanchas", value: [41, 60] },
];

const ENGINES: Array<{ label: string; value: NauticalFilters["engine"] }> = [
  { label: "Qualquer motor", value: "qualquer" },
  { label: "Bi-motor (mar aberto)", value: "bi-motor" },
  { label: "Mono-motor", value: "mono-motor" },
];

const DEPARTURES: Array<{ label: string; note: string; value: NauticalFilters["departure"] }> = [
  { label: "Qualquer píer", note: "Todas as saídas", value: "qualquer" },
  { label: "Cais de Santa Luzia", note: "Centro histórico de Angra", value: "Santa Luzia" },
  { label: "Conceição de Jacareí", note: "Travessia mais rápida", value: "Conceição de Jacareí" },
];

export function FilterSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { filters, setFilters, resetFilters, showToast } = useApp();
  const results = filterExperiences(filters).length;

  const toggleAmenity = (amenity: string) => {
    setFilters((current) => ({
      ...current,
      amenities: current.amenities.includes(amenity)
        ? current.amenities.filter((item) => item !== amenity)
        : [...current.amenities, amenity],
    }));
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Filtros Náuticos"
      subtitle="Angra dos Reis • Ilha Grande"
      initiallyExpanded
      footer={
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="font-display text-headline-sm font-extrabold text-deep-navy">{results} roteiros</p>
            <p className="text-label-sm text-deep-navy/70">na demonstração</p>
          </div>
          <Button
            fullWidth
            onClick={() => {
              onClose();
              showToast(`${results} roteiros encontrados com seus filtros.`);
            }}
          >
            Aplicar filtros
            <span className="ml-1 rounded-full bg-white/20 px-2 py-0.5 text-label-sm">{results}</span>
          </Button>
        </div>
      }
    >
      <div className="mb-4 flex items-center gap-3 rounded-2xl bg-warm-sand p-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-coral-ink">
          <Sailboat className="h-5 w-5" />
        </span>
        <p className="text-body-sm text-deep-navy/80">
          <strong className="font-bold">Dica do Guaiamu:</strong> lanchas que saem do Cais de Santa Luzia até as 09:30 pegam mar espelhado na Lagoa Azul! Condição ilustrativa.
        </p>
      </div>

      <FilterGroup title="Tamanho da embarcação" icon={<Waves className="h-4 w-4" />}>
        <div className="grid grid-cols-2 gap-2">
          {FEET_OPTIONS.map((option) => {
            const active = filters.feetRange[0] === option.value[0] && filters.feetRange[1] === option.value[1];
            return (
              <button
                key={option.label}
                type="button"
                aria-pressed={active}
                onClick={() => setFilters((current) => ({ ...current, feetRange: option.value }))}
                className={cn(
                  "rounded-xl border p-3 text-left transition active:scale-[0.98]",
                  active ? "border-guaiamu-blue bg-primary-soft" : "border-coastal-line bg-white",
                )}
              >
                <span className="block text-label-lg font-bold text-deep-navy">{option.label}</span>
                <span className="block text-label-sm text-deep-navy/70">{option.note}</span>
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Motorização" icon={<Sailboat className="h-4 w-4" />}>
        <div className="flex flex-wrap gap-2">
          {ENGINES.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={filters.engine === option.value}
              onClick={() => setFilters((current) => ({ ...current, engine: option.value }))}
              className={cn("guaiamu-chip border", filters.engine === option.value ? "border-guaiamu-blue bg-guaiamu-blue text-white" : "border-coastal-line bg-white text-deep-navy/70")}
            >
              {option.label}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Píer ou ponto de embarque" icon={<Anchor className="h-4 w-4" />}>
        <div className="space-y-2">
          {DEPARTURES.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={filters.departure === option.value}
              onClick={() => setFilters((current) => ({ ...current, departure: option.value }))}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition",
                filters.departure === option.value ? "border-guaiamu-blue bg-primary-soft" : "border-coastal-line bg-white",
              )}
            >
              <span className={cn("flex h-5 w-5 items-center justify-center rounded-full border", filters.departure === option.value ? "border-guaiamu-blue bg-guaiamu-blue text-white" : "border-deep-navy/25")}>
                {filters.departure === option.value ? <Check className="h-3 w-3" /> : null}
              </span>
              <span>
                <span className="block text-label-lg font-bold text-deep-navy">{option.label}</span>
                <span className="block text-label-sm text-deep-navy/70">{option.note}</span>
              </span>
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Faixa de investimento" icon={<SlidersHorizontal className="h-4 w-4" />}>
        <div className="flex items-baseline justify-between">
          <span className="font-display text-headline-sm font-extrabold text-guaiamu-blue">
            Até R$ {filters.maxPrice}
          </span>
          <span className="text-label-sm text-deep-navy/70">por pessoa</span>
        </div>
        <input
          type="range"
          min={80}
          max={400}
          step={20}
          value={filters.maxPrice}
          onChange={(event) => setFilters((current) => ({ ...current, maxPrice: Number(event.target.value) }))}
          aria-label="Preço máximo por pessoa"
          className="mt-2 w-full accent-guaiamu-blue"
        />
        <div className="mt-1 flex justify-between font-display text-label-sm text-deep-navy/70">
          <span>R$ 80</span>
          <span>R$ 400+</span>
        </div>
      </FilterGroup>

      <FilterGroup title={`Comodidades & inclusões${filters.amenities.length ? ` · ${filters.amenities.length} ativas` : ""}`} icon={<Check className="h-4 w-4" />}>
        <div className="flex flex-wrap gap-2">
          {AMENITIES.map((amenity) => {
            const active = filters.amenities.includes(amenity);
            return (
              <button
                key={amenity}
                type="button"
                aria-pressed={active}
                onClick={() => toggleAmenity(amenity)}
                className={cn(
                  "guaiamu-chip border text-label-sm",
                  active ? "border-mangrove-green bg-secondary-container text-on-secondary-container" : "border-coastal-line bg-white text-deep-navy/70",
                )}
              >
                {active ? <Check className="h-3 w-3" /> : null}
                {amenity}
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <button type="button" onClick={resetFilters} className="mt-2 w-full rounded-xl border border-dashed border-coral/40 py-3 text-label-md font-bold text-coral-ink transition hover:bg-coral/5">
        Limpar todos os filtros
      </button>
    </BottomSheet>
  );
}

function FilterGroup({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="mb-5 border-t border-coastal-line pt-4">
      <h3 className="mb-3 flex items-center gap-2 font-display text-label-lg font-bold text-deep-navy">
        <span className="text-guaiamu-blue">{icon}</span>
        {title}
      </h3>
      {children}
    </section>
  );
}
