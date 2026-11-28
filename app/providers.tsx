"use client";

import * as React from "react";
import { CheckCircle2, X } from "lucide-react";
import { DEFAULT_FILTERS } from "@/lib/data";
import type { NauticalFilters } from "@/lib/types";
import { cn } from "@/lib/utils";

type AppContextValue = {
  saved: string[];
  isSaved: (id: string) => boolean;
  toggleSave: (id: string) => void;
  trip: string[];
  addToTrip: (id: string) => void;
  filters: NauticalFilters;
  setFilters: React.Dispatch<React.SetStateAction<NauticalFilters>>;
  resetFilters: () => void;
  showToast: (message: string) => void;
};

const AppContext = React.createContext<AppContextValue | null>(null);

const STORAGE = {
  saved: "guaiamu.saved",
  trip: "guaiamu.trip",
  filters: "guaiamu.filters",
} as const;

function readArray(key: string): string[] {
  try {
    const value = localStorage.getItem(key);
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [saved, setSaved] = React.useState<string[]>([]);
  const [trip, setTrip] = React.useState<string[]>([]);
  const [filters, setFilters] = React.useState<NauticalFilters>(DEFAULT_FILTERS);
  const [toast, setToast] = React.useState<string | null>(null);
  const toastTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    setSaved(readArray(STORAGE.saved));
    setTrip(readArray(STORAGE.trip));
    try {
      const value = localStorage.getItem(STORAGE.filters);
      if (value) setFilters({ ...DEFAULT_FILTERS, ...JSON.parse(value) });
    } catch {
      // mantém filtros padrão
    }
  }, []);

  React.useEffect(() => {
    localStorage.setItem(STORAGE.saved, JSON.stringify(saved));
  }, [saved]);

  React.useEffect(() => {
    localStorage.setItem(STORAGE.trip, JSON.stringify(trip));
  }, [trip]);

  React.useEffect(() => {
    localStorage.setItem(STORAGE.filters, JSON.stringify(filters));
  }, [filters]);

  const showToast = React.useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const value = React.useMemo<AppContextValue>(
    () => ({
      saved,
      isSaved: (id) => saved.includes(id),
      toggleSave: (id) => {
        setSaved((current) => {
          const exists = current.includes(id);
          showToast(exists ? "Removido dos salvos." : "Boa! Salvo no seu Guaiamu.");
          return exists ? current.filter((item) => item !== id) : [...current, id];
        });
      },
      trip,
      addToTrip: (id) => {
        setTrip((current) => (current.includes(id) ? current : [...current, id]));
        showToast("Adicionado ao seu roteiro. Bora explorar!");
      },
      filters,
      setFilters,
      resetFilters: () => setFilters(DEFAULT_FILTERS),
      showToast,
    }),
    [saved, trip, filters, showToast],
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className={cn(
          "pointer-events-none fixed left-1/2 top-20 z-[100] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 transition-all duration-300",
          toast ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0",
        )}
      >
        {toast ? (
          <div className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-deep-navy px-4 py-3 text-white shadow-float">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-ocean-blue" />
            <span className="flex-1 text-body-sm font-medium">{toast}</span>
            <button
              aria-label="Fechar aviso"
              onClick={() => setToast(null)}
              className="rounded-full p-1 text-white/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </div>
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const context = React.useContext(AppContext);
  if (!context) throw new Error("useApp deve ser usado dentro de AppProviders");
  return context;
}
