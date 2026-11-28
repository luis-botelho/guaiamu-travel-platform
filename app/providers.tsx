"use client";

import * as React from "react";
import { CheckCircle2, X } from "lucide-react";
import { DEFAULT_FILTERS } from "@/lib/data";
import type { CommunityPost, NauticalFilters, Review, ServicePackage } from "@/lib/types";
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
  likedPosts: string[];
  toggleLikePost: (id: string) => void;
  following: string[];
  toggleFollow: (id: string) => void;
  cart: string[];
  addToCart: (id: string) => void;
  myPosts: CommunityPost[];
  publishPost: (post: CommunityPost) => void;
  myReviews: Review[];
  addReview: (review: Review) => void;
  myPackages: ServicePackage[];
  publishPackage: (pkg: ServicePackage) => void;
  mapLayer: "ilustrado" | "google";
  setMapLayer: (layer: "ilustrado" | "google") => void;
  showToast: (message: string) => void;
};

const AppContext = React.createContext<AppContextValue | null>(null);

const STORAGE = {
  saved: "guaiamu.saved",
  trip: "guaiamu.trip",
  filters: "guaiamu.filters",
  likedPosts: "guaiamu.likedPosts",
  following: "guaiamu.following",
  cart: "guaiamu.cart",
  myPosts: "guaiamu.myPosts",
  myReviews: "guaiamu.myReviews",
  myPackages: "guaiamu.myPackages",
  mapLayer: "guaiamu.mapLayer",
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

function readItems<T>(key: string): T[] {
  try {
    const value = localStorage.getItem(key);
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [saved, setSaved] = React.useState<string[]>([]);
  const [trip, setTrip] = React.useState<string[]>([]);
  const [filters, setFilters] = React.useState<NauticalFilters>(DEFAULT_FILTERS);
  const [likedPosts, setLikedPosts] = React.useState<string[]>([]);
  const [following, setFollowing] = React.useState<string[]>([]);
  const [cart, setCart] = React.useState<string[]>([]);
  const [myPosts, setMyPosts] = React.useState<CommunityPost[]>([]);
  const [myReviews, setMyReviews] = React.useState<Review[]>([]);
  const [myPackages, setMyPackages] = React.useState<ServicePackage[]>([]);
  const [mapLayer, setMapLayerState] = React.useState<"ilustrado" | "google">("ilustrado");
  const [toast, setToast] = React.useState<string | null>(null);
  const toastTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    setSaved(readArray(STORAGE.saved));
    setTrip(readArray(STORAGE.trip));
    setLikedPosts(readArray(STORAGE.likedPosts));
    setFollowing(readArray(STORAGE.following));
    setCart(readArray(STORAGE.cart));
    setMyPosts(readItems<CommunityPost>(STORAGE.myPosts));
    setMyReviews(readItems<Review>(STORAGE.myReviews));
    setMyPackages(readItems<ServicePackage>(STORAGE.myPackages));
    const layer = localStorage.getItem(STORAGE.mapLayer);
    if (layer === "ilustrado" || layer === "google") setMapLayerState(layer);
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

  React.useEffect(() => localStorage.setItem(STORAGE.likedPosts, JSON.stringify(likedPosts)), [likedPosts]);
  React.useEffect(() => localStorage.setItem(STORAGE.following, JSON.stringify(following)), [following]);
  React.useEffect(() => localStorage.setItem(STORAGE.cart, JSON.stringify(cart)), [cart]);
  React.useEffect(() => localStorage.setItem(STORAGE.myPosts, JSON.stringify(myPosts)), [myPosts]);
  React.useEffect(() => localStorage.setItem(STORAGE.myReviews, JSON.stringify(myReviews)), [myReviews]);
  React.useEffect(() => localStorage.setItem(STORAGE.myPackages, JSON.stringify(myPackages)), [myPackages]);
  React.useEffect(() => localStorage.setItem(STORAGE.mapLayer, mapLayer), [mapLayer]);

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
      likedPosts,
      toggleLikePost: (id) => {
        setLikedPosts((current) => {
          const exists = current.includes(id);
          showToast(exists ? "Curtida removida." : "Você curtiu esta história. Obrigado por dividir!");
          return exists ? current.filter((item) => item !== id) : [...current, id];
        });
      },
      following,
      toggleFollow: (id) => {
        setFollowing((current) => {
          const exists = current.includes(id);
          showToast(exists ? "Você deixou de seguir." : "Agora você segue este criador.");
          return exists ? current.filter((item) => item !== id) : [...current, id];
        });
      },
      cart,
      addToCart: (id) => {
        setCart((current) => (current.includes(id) ? current : [...current, id]));
        showToast("Pacote adicionado à sua sacola de viagem.");
      },
      myPosts,
      publishPost: (post) => {
        setMyPosts((current) => [post, ...current]);
        showToast("Sua publicação entrou na comunidade e no mapa!");
      },
      myReviews,
      addReview: (review) => {
        setMyReviews((current) => [review, ...current]);
        showToast("Avaliação publicada. Obrigado por ajudar a comunidade!");
      },
      myPackages,
      publishPackage: (pkg) => {
        setMyPackages((current) => [pkg, ...current]);
        showToast("Pacote publicado no seu portfólio e no mapa!");
      },
      mapLayer,
      setMapLayer: setMapLayerState,
      showToast,
    }),
    [saved, trip, filters, likedPosts, following, cart, myPosts, myReviews, myPackages, mapLayer, showToast],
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
