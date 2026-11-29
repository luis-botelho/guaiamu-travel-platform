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
  const [open, setOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const listId = React.useId();
  const labelId = `${listId}-label`;
  const blurTimer = React.useRef<number | undefined>(undefined);

  const matches = React.useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return SEARCH_SUGGESTIONS.slice(0, 5);
    return SEARCH_SUGGESTIONS.filter((item) => item.label.toLowerCase().includes(term)).slice(0, 6);
  }, [query]);

  const showList = open && matches.length > 0;
  const activeId = showList && activeIndex >= 0 ? `${listId}-option-${activeIndex}` : undefined;

  React.useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  React.useEffect(() => () => window.clearTimeout(blurTimer.current), []);

  const target = (id: string) => {
    if (id === "ilhas-paradisiacas") return "/experience/ilhas-paradisiacas";
    if (id === "capitao-renan") return "/guide/capitao-renan";
    if (id === "como-chegar") return "/transport";
    return `/search?q=${encodeURIComponent(id)}`;
  };

  const select = (id: string, label: string) => {
    window.clearTimeout(blurTimer.current);
    setQuery(label);
    setOpen(false);
    setActiveIndex(-1);
    router.push(target(id));
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (matches.length === 0 && (event.key === "ArrowDown" || event.key === "ArrowUp")) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(0);
      } else {
        setActiveIndex((current) => (current + 1) % matches.length);
      }
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setActiveIndex(matches.length - 1);
      } else {
        setActiveIndex((current) => (current <= 0 ? matches.length - 1 : current - 1));
      }
      return;
    }
    if (event.key === "Enter" && showList && activeIndex >= 0) {
      event.preventDefault();
      const item = matches[activeIndex];
      if (item) select(item.id, item.label);
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      if (open) {
        setOpen(false);
        setActiveIndex(-1);
      } else if (query) {
        setQuery("");
      }
    }
  };

  return (
    <div className={cn("relative z-30", className)}>
      <div className="flex items-center gap-2">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
            setActiveIndex(-1);
            router.push(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search");
          }}
          role="search"
          className="flex h-12 min-w-0 flex-1 items-center gap-2 rounded-full border border-coastal-line bg-white px-4 shadow-sm focus-within:border-guaiamu-blue focus-within:ring-2 focus-within:ring-guaiamu-blue/10"
        >
          <Search className="h-[18px] w-[18px] shrink-0 text-guaiamu-blue" aria-hidden="true" />
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(true);
            }}
            onKeyDown={onKeyDown}
            onFocus={() => {
              window.clearTimeout(blurTimer.current);
              setOpen(true);
            }}
            onBlur={() => {
              blurTimer.current = window.setTimeout(() => {
                setOpen(false);
                setActiveIndex(-1);
              }, 140);
            }}
            placeholder={placeholder}
            aria-label="Buscar"
            role="combobox"
            aria-expanded={showList}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-body-md text-deep-navy placeholder:text-deep-navy/70 focus-visible:ring-2 focus-visible:ring-guaiamu-blue"
          />
          {query ? (
            <button
              type="button"
              aria-label="Limpar busca"
              onClick={() => {
                setQuery("");
                setActiveIndex(-1);
              }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-deep-navy/70 hover:bg-coastal-mist focus-visible:ring-2 focus-visible:ring-guaiamu-blue"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </form>

        {showFilters ? (
          <button
            type="button"
            aria-label="Filtros de busca"
            onClick={() => {
              if (onFilters) onFilters();
              else showToast("Filtros náuticos abertos na busca avançada.");
            }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-guaiamu-blue text-white shadow-float transition active:scale-95"
          >
            <SlidersHorizontal className="h-[19px] w-[19px]" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div className="absolute left-0 right-0 top-[calc(100%+8px)] overflow-hidden rounded-2xl border border-coastal-line bg-white shadow-float" hidden={!showList}>
        <p id={labelId} className="border-b border-coastal-line px-4 py-2 text-label-sm font-bold uppercase tracking-wider text-deep-navy/70">
          Sugestões do Guaiamu
        </p>
        <ul id={listId} role="listbox" aria-labelledby={labelId} className="max-h-80 overflow-y-auto">
          {matches.map((item, index) => (
            <li
              key={item.id}
              id={`${listId}-option-${index}`}
              role="option"
              aria-selected={activeIndex === index}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => select(item.id, item.label)}
              className={cn(
                "flex cursor-pointer items-center gap-3 border-l-4 px-4 py-3 text-left transition",
                activeIndex === index
                  ? "border-guaiamu-blue bg-primary-soft ring-1 ring-inset ring-guaiamu-blue/25"
                  : "border-transparent hover:bg-coastal-mist",
              )}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1 truncate text-label-lg font-semibold text-deep-navy">{item.label}</span>
              <span className="shrink-0 rounded-full bg-coastal-mist px-2 py-0.5 text-label-sm text-deep-navy/70">{item.kind}</span>
            </li>
          ))}
        </ul>
      </div>
      <p role="status" className="sr-only">
        {showList ? `${matches.length} sugestões disponíveis. Use as setas para navegar.` : ""}
      </p>
    </div>
  );
}
