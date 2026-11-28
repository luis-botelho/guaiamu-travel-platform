"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { SEARCH_SUGGESTIONS } from "@/lib/data";
import { useApp } from "@/app/providers";
import { cn } from "@/lib/utils";

export function SearchBar({
  placeholder = "Buscar praias, passeios, lanchas...",
  initialValue = "",
  showFilters = true,
  onFilters,
  className,
}: {
  placeholder?: string;
  initialValue?: string;
  showFilters?: boolean;
  onFilters?: () => void;
  className?: string;
}) {
  const router = useRouter();
  const { showToast } = useApp();
  const [query, setQuery] = React.useState(initialValue);
  const [focused, setFocused] = React.useState(false);

  const matches = React.useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return SEARCH_SUGGESTIONS.slice(0, 5);
    return SEARCH_SUGGESTIONS.filter((item) => item.label.toLowerCase().includes(term)).slice(0, 6);
  }, [query]);

  const target = (id: string) => {
    if (id === "ilhas-paradisiacas") return "/experience/ilhas-paradisiacas";
    if (id === "capitao-renan") return "/guide/capitao-renan";
    if (id === "como-chegar") return "/transport";
    return `/search?q=${encodeURIComponent(id)}`;
  };

  return (
    <div className={cn("relative z-30", className)}>
      <div className="flex items-center gap-2">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setFocused(false);
            router.push(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search");
          }}
          className="flex h-12 min-w-0 flex-1 items-center gap-2 rounded-full border border-coastal-line bg-white px-4 shadow-sm focus-within:border-guaiamu-blue focus-within:ring-2 focus-within:ring-guaiamu-blue/10"
        >
          <Search className="h-[18px] w-[18px] shrink-0 text-guaiamu-blue" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => window.setTimeout(() => setFocused(false), 140)}
            placeholder={placeholder}
            aria-label="Buscar"
            className="min-w-0 flex-1 bg-transparent text-body-md text-deep-navy outline-none placeholder:text-deep-navy/40"
          />
          {query ? (
            <button type="button" aria-label="Limpar busca" onClick={() => setQuery("")} className="text-deep-navy/40 hover:text-deep-navy">
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </form>

        {showFilters ? (
          <button
            aria-label="Filtros de busca"
            onClick={() => {
              if (onFilters) onFilters();
              else showToast("Filtros náuticos abertos na busca avançada.");
            }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-guaiamu-blue text-white shadow-float transition active:scale-95"
          >
            <SlidersHorizontal className="h-[19px] w-[19px]" />
          </button>
        ) : null}
      </div>

      {focused && matches.length > 0 ? (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] overflow-hidden rounded-2xl border border-coastal-line bg-white shadow-float">
          <p className="border-b border-coastal-line px-4 py-2 font-display text-label-sm font-bold uppercase tracking-wider text-deep-navy/45">
            Sugestões do Guaiamu
          </p>
          {matches.map((item) => (
            <button
              key={item.id}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                setQuery(item.label);
                setFocused(false);
                router.push(target(item.id));
              }}
              className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-coastal-mist"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
                <Search className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0 flex-1 truncate font-display text-label-lg font-semibold text-deep-navy">{item.label}</span>
              <span className="shrink-0 rounded-full bg-coastal-mist px-2 py-0.5 font-display text-label-sm text-deep-navy/55">{item.kind}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
