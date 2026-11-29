"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, X } from "lucide-react";
import { DEFAULT_FILTERS, LOCAL_AUTHOR, createLocalId } from "@/lib/data";
import { STORAGE_KEYS } from "@/lib/storageKeys";
import type { CommunityPost, NauticalFilters, Review, ServicePackage } from "@/lib/types";
import { cn } from "@/lib/utils";

export type ToastAction = { label: string; href: string };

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
  showToast: (message: string, action?: ToastAction) => void;
};

const AppContext = React.createContext<AppContextValue | null>(null);

const STORAGE = STORAGE_KEYS;

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function readArray(key: string): string[] {
  try {
    const value = localStorage.getItem(key);
    const parsed: unknown = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function readItems<T>(key: string, isValid: (value: unknown) => value is T): T[] {
  try {
    const value = localStorage.getItem(key);
    const parsed: unknown = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed.filter(isValid) : [];
  } catch {
    return [];
  }
}

function isCommunityPost(value: unknown): value is CommunityPost {
  return isRecord(value) && typeof value.id === "string" && typeof value.title === "string" && typeof value.authorId === "string";
}

function isReview(value: unknown): value is Review {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.targetId === "string" &&
    typeof value.author === "string" &&
    typeof value.rating === "number"
  );
}

function isServicePackage(value: unknown): value is ServicePackage {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.creatorId === "string" &&
    typeof value.title === "string" &&
    typeof value.price === "number"
  );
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
  const [hydrated, setHydrated] = React.useState(false);
  const [toast, setToast] = React.useState<{ message: string; action?: ToastAction } | null>(null);
  const toastTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    try {
      setSaved(readArray(STORAGE.saved));
      setTrip(readArray(STORAGE.trip));
      setLikedPosts(readArray(STORAGE.likedPosts));
      setFollowing(readArray(STORAGE.following));
      setCart(readArray(STORAGE.cart));
      setMyPosts(readItems<CommunityPost>(STORAGE.myPosts, isCommunityPost));
      setMyReviews(readItems<Review>(STORAGE.myReviews, isReview));
      setMyPackages(readItems<ServicePackage>(STORAGE.myPackages, isServicePackage));
      const layer = localStorage.getItem(STORAGE.mapLayer);
      if (layer === "ilustrado" || layer === "google") setMapLayerState(layer);
      const value = localStorage.getItem(STORAGE.filters);
      if (value) setFilters({ ...DEFAULT_FILTERS, ...JSON.parse(value) });
    } catch {
      // mantém o estado padrão se o navegador bloquear o armazenamento
    } finally {
      setHydrated(true);
    }
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE.saved, JSON.stringify(saved));
      localStorage.setItem(STORAGE.trip, JSON.stringify(trip));
      localStorage.setItem(STORAGE.filters, JSON.stringify(filters));
      localStorage.setItem(STORAGE.likedPosts, JSON.stringify(likedPosts));
      localStorage.setItem(STORAGE.following, JSON.stringify(following));
      localStorage.setItem(STORAGE.cart, JSON.stringify(cart));
      localStorage.setItem(STORAGE.myPosts, JSON.stringify(myPosts));
      localStorage.setItem(STORAGE.myReviews, JSON.stringify(myReviews));
      localStorage.setItem(STORAGE.myPackages, JSON.stringify(myPackages));
      localStorage.setItem(STORAGE.mapLayer, mapLayer);
    } catch {
      // persistência é opcional nesta demonstração
    }
  }, [hydrated, saved, trip, filters, likedPosts, following, cart, myPosts, myReviews, myPackages, mapLayer]);

  React.useEffect(() => () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  const showToast = React.useCallback((message: string, action?: ToastAction) => {
    setToast({ message, action });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4200);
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
        setMyPosts((current) => [post, ...current.filter((item) => item.id !== post.id)]);
        showToast("Anotei no caderno deste dispositivo. Ver no mapa", {
          label: "Ver no mapa",
          href: `/map#${encodeURIComponent(post.id)}`,
        });
      },
      myReviews,
      addReview: (review) => {
        // Avaliações também são locais: sem compra verificada e sempre com a identidade canônica.
        const localReview: Review = {
          ...review,
          id: /^review-\d+$/.test(review.id) ? createLocalId("review") : review.id,
          author: LOCAL_AUTHOR.name,
          avatar: LOCAL_AUTHOR.avatar,
          verifiedPurchase: false,
        };
        setMyReviews((current) => [localReview, ...current.filter((item) => item.id !== localReview.id)]);
        showToast("Avaliação anotada neste navegador. Obrigado por ajudar!");
      },
      myPackages,
      publishPackage: (pkg) => {
        setMyPackages((current) => [pkg, ...current.filter((item) => item.id !== pkg.id)]);
        showToast("Pacote anotado neste dispositivo. Ver no mapa", {
          label: "Ver no mapa",
          href: `/map?place=${encodeURIComponent(pkg.id)}`,
        });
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
            <span className="flex-1 text-body-sm font-medium">{toast.message}</span>
            {toast.action ? (
              <Link
                href={toast.action.href}
                onClick={() => setToast(null)}
                className="shrink-0 font-display text-label-sm font-bold text-ocean-blue underline underline-offset-2"
              >
                {toast.action.label}
              </Link>
            ) : null}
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
