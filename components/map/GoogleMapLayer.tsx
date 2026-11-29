"use client";

import * as React from "react";
import { ExternalLink, Loader2, Star } from "lucide-react";
import type { MapItem } from "@/components/map/InteractiveMap";
import { useApp } from "@/app/providers";
import { cn } from "@/lib/utils";

type GoogleMaps = {
  Map: new (element: HTMLElement, options: Record<string, unknown>) => GoogleMap;
  marker: {
    AdvancedMarkerElement: new (options: Record<string, unknown>) => GoogleMarker;
  };
  event: {
    clearInstanceListeners: (instance: object) => void;
  };
};

type GoogleMap = {
  panTo: (position: { lat: number; lng: number }) => void;
  setZoom: (zoom: number) => void;
};

type GoogleMarker = { map: GoogleMap | null };

declare global {
  interface Window {
    google?: { maps: GoogleMaps };
    __guaiamuGoogleMaps?: Promise<GoogleMaps>;
    __guaiamuGoogleMapsScript?: HTMLScriptElement | null;
  }
}

const GLYPHS: Record<string, string> = {
  guaiamu: "🦀",
  gaivota: "🕊️",
  tartaruga: "🐢",
  barco: "⛵",
  restaurante: "🍽️",
  guia: "🧭",
  tesouro: "💎",
  recife: "🪸",
  lua: "🌙",
};

const CENTER = { lat: -23.025, lng: -44.68 };

const MAP_STYLE: Array<Record<string, unknown>> = [
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#bfe8f2" }] },
  { featureType: "landscape", elementType: "geometry", stylers: [{ color: "#fff8e8" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#f5ebd4" }] },
  { featureType: "road", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#101f59" }] },
];

type PlaceDetails = {
  name: string;
  address?: string;
  rating?: number;
  userRatingCount?: number;
  photoName?: string;
  reviews?: Array<{ text: string; rating?: number; author: string }>;
  url?: string;
};

/** Defesa em profundidade: só links https do Google viram âncora clicável. */
function safeExternalUrl(value?: string): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    const isGoogle = host === "maps.app.goo.gl" || /(^|\.)google\.[a-z.]+$/.test(host);
    return url.protocol === "https:" && isGoogle ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

/** Uma falha não pode ficar congelada na cache: a nova tentativa precisa de um script novo. */
function clearFailedGoogleMapsLoad() {
  window.__guaiamuGoogleMapsScript?.remove();
  window.__guaiamuGoogleMapsScript = undefined;
  delete window.__guaiamuGoogleMaps;
}

function loadGoogleMaps(key: string): Promise<GoogleMaps> {
  if (window.google?.maps) return Promise.resolve(window.google.maps);
  if (window.__guaiamuGoogleMaps) return window.__guaiamuGoogleMaps;

  window.__guaiamuGoogleMaps = new Promise<GoogleMaps>((resolve, reject) => {
    const script = document.createElement("script");
    window.__guaiamuGoogleMapsScript = script;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&libraries=marker&loading=async`;
    script.async = true;
    script.onload = () => {
      if (window.google?.maps) {
        window.__guaiamuGoogleMapsScript = undefined;
        resolve(window.google.maps);
        return;
      }
      clearFailedGoogleMapsLoad();
      reject(new Error("Maps indisponível"));
    };
    script.onerror = () => {
      clearFailedGoogleMapsLoad();
      reject(new Error("Falha ao carregar o Google Maps"));
    };
    document.head.appendChild(script);
  });

  return window.__guaiamuGoogleMaps;
}

export function GoogleMapLayer({
  items,
  selectedId,
  onSelect,
  className,
  onFallback,
}: {
  items: MapItem[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  className?: string;
  onFallback?: () => void;
}) {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const { setMapLayer } = useApp();
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const mapRef = React.useRef<GoogleMap | null>(null);
  const markersRef = React.useRef<GoogleMarker[]>([]);
  const onSelectRef = React.useRef(onSelect);
  const [status, setStatus] = React.useState<"loading" | "ready" | "error">(key ? "loading" : "error");
  const [place, setPlace] = React.useState<PlaceDetails | null>(null);
  const [placeLoading, setPlaceLoading] = React.useState(false);
  const [retryKey, setRetryKey] = React.useState(0);

  // Apenas valores primitivos entram nas dependências: trocar de filtro não deve refazer o pan nem o fetch.
  const selectedItem = items.find((entry) => entry.id === selectedId);
  const selectedLat = selectedItem?.coordinates[1];
  const selectedLng = selectedItem?.coordinates[0];
  const selectedPlaceId = selectedItem?.placeId;

  React.useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  React.useEffect(() => {
    if (!key && process.env.NODE_ENV !== "production") {
      // Detalhes de configuração apenas em desenvolvimento; nunca na interface.
      console.log("[Guaiamu] Mapa detalhado desativado: configure NEXT_PUBLIC_GOOGLE_MAPS_API_KEY em .env.local.");
    }
  }, [key]);

  // Criação: uma única vez por chave/nova tentativa. Filtros não entram aqui, para preservar zoom e posição.
  React.useEffect(() => {
    if (!key || !containerRef.current) return;
    let cancelled = false;
    let createdMap: GoogleMap | null = null;

    loadGoogleMaps(key)
      .then((maps) => {
        if (cancelled || !containerRef.current) return;
        createdMap = new maps.Map(containerRef.current, {
          center: CENTER,
          zoom: 11,
          mapId: "DEMO_MAP_ID",
          styles: MAP_STYLE,
          disableDefaultUI: false,
          clickableIcons: false,
        });
        mapRef.current = createdMap;
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
      const map = createdMap ?? mapRef.current;
      if (map && window.google?.maps?.event) {
        window.google.maps.event.clearInstanceListeners(map);
      }
      mapRef.current = null;
    };
  }, [key, retryKey]);

  // Sincronização: só os marcadores mudam quando os filtros mudam; o mapa permanece o mesmo.
  React.useEffect(() => {
    const map = mapRef.current;
    const maps = window.google?.maps;
    if (!map || !maps || status !== "ready") return;

    markersRef.current.forEach((marker) => (marker.map = null));
    markersRef.current = items.map((item) => {
      const markerContent = document.createElement("button");
      markerContent.type = "button";
      markerContent.className = "guaiamu-google-marker";
      markerContent.setAttribute("aria-label", `Ver ${item.title}`);
      const sticker = document.createElement("span");
      sticker.className = "guaiamu-google-marker-sticker";
      sticker.textContent = GLYPHS[item.sticker ?? "guaiamu"];
      const label = document.createElement("span");
      label.className = "guaiamu-google-marker-label";
      label.textContent = item.price
        ? `R$ ${item.price.toFixed(0).replace(".", ",")}`
        : item.title.split(" ").slice(0, 2).join(" ");
      markerContent.append(sticker, label);
      markerContent.addEventListener("click", (event) => {
        event.stopPropagation();
        onSelectRef.current?.(item.id);
      });

      return new maps.marker.AdvancedMarkerElement({
        map,
        position: { lat: item.coordinates[1], lng: item.coordinates[0] },
        content: markerContent,
        title: item.title,
      });
    });

    return () => {
      markersRef.current.forEach((marker) => (marker.map = null));
      markersRef.current = [];
    };
  }, [items, status]);

  React.useEffect(() => {
    if (
      status !== "ready" ||
      !selectedId ||
      typeof selectedLat !== "number" ||
      typeof selectedLng !== "number"
    ) {
      setPlace(null);
      setPlaceLoading(false);
      return;
    }

    const map = mapRef.current;
    if (map) {
      map.panTo({ lat: selectedLat, lng: selectedLng });
      map.setZoom(13);
    }

    if (!selectedPlaceId) {
      setPlace(null);
      setPlaceLoading(false);
      return;
    }

    const controller = new AbortController();
    let cancelled = false;
    // 8s sem resposta já é silêncio: aborta sem expor mensagem do Google na interface.
    const timeoutSignal = typeof AbortSignal.timeout === "function" ? AbortSignal.timeout(8000) : null;
    timeoutSignal?.addEventListener("abort", () => controller.abort(), { once: true });
    const fallbackTimeoutId = timeoutSignal ? undefined : window.setTimeout(() => controller.abort(), 8000);

    setPlaceLoading(true);
    fetch(`/api/places/details?placeId=${encodeURIComponent(selectedPlaceId)}`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("Places indisponível"))))
      .then((data: PlaceDetails) => {
        if (!cancelled) setPlace(data);
      })
      .catch(() => {
        if (!cancelled) setPlace(null);
      })
      .finally(() => {
        if (fallbackTimeoutId !== undefined) window.clearTimeout(fallbackTimeoutId);
        if (!cancelled) setPlaceLoading(false);
      });

    return () => {
      cancelled = true;
      if (fallbackTimeoutId !== undefined) window.clearTimeout(fallbackTimeoutId);
      controller.abort();
      setPlaceLoading(false);
    };
  }, [status, selectedId, selectedLat, selectedLng, selectedPlaceId]);

  const backToIllustrated = () => {
    if (onFallback) onFallback();
    else setMapLayer("ilustrado");
  };

  if (!key || status === "error") {
    return (
      <div className={cn("flex h-full w-full items-center justify-center bg-warm-sand p-6 text-center", className)}>
        <div className="max-w-sm">
          <h2 className="font-display text-headline-sm font-bold text-deep-navy">Mapa detalhado indisponível</h2>
          <p className="mt-2 text-body-sm leading-relaxed text-deep-navy/70">
            Mapa detalhado indisponível por aqui. Volte às figurinhas ou tente de novo em instantes.
          </p>
          <div className="mt-4 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
            <button type="button" onClick={backToIllustrated} className="guaiamu-primary w-full sm:w-auto">
              Voltar ao mapa ilustrado
            </button>
            {key ? (
              <button
                type="button"
                onClick={() => {
                  // Volta ao estado de carregamento para remontar o contêiner antes de tentar de novo.
                  setStatus("loading");
                  setRetryKey((current) => current + 1);
                }}
                className="guaiamu-secondary w-full sm:w-auto"
              >
                Tentar novamente
              </button>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-[#bfe8f2]", className)}>
      <div ref={containerRef} role="region" aria-label="Mapa interativo Google Maps" className="absolute inset-0" />
      {status === "loading" ? (
        <div className="absolute inset-0 flex items-center justify-center bg-white/70">
          <Loader2 className="h-6 w-6 animate-spin text-guaiamu-blue" />
        </div>
      ) : null}
      <span className="pointer-events-none absolute bottom-2 left-3 rounded-full bg-white/90 px-2.5 py-1 text-label-sm font-semibold text-deep-navy/70 backdrop-blur-sm">
        Dados e mapa © Google
      </span>
      {selectedId && place ? (
        <div className="absolute bottom-10 left-3 right-3 z-10 max-w-sm rounded-2xl bg-white p-3 shadow-float ring-1 ring-deep-navy/5 md:left-auto md:right-6">
          <div className="flex gap-3">
            {place.photoName ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`/api/places/photo?name=${encodeURIComponent(place.photoName)}&maxWidth=240`}
                alt={`Foto de ${place.name}`}
                className="h-20 w-20 shrink-0 rounded-xl object-cover"
              />
            ) : null}
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-label-lg font-bold text-deep-navy">{place.name}</p>
              {place.address ? <p className="truncate text-label-sm text-deep-navy/70">{place.address}</p> : null}
              {place.rating ? (
                <p className="mt-1 flex items-center gap-1 text-label-sm font-bold text-deep-navy">
                  <Star className="h-3.5 w-3.5 fill-coral-ink text-coral-ink" aria-hidden="true" />
                  {place.rating.toFixed(1)} <span className="font-normal text-deep-navy/70">({place.userRatingCount})</span>
                </p>
              ) : null}
              {place.reviews?.[0] ? (
                <p className="mt-1 line-clamp-2 text-label-sm italic text-deep-navy/70">“{place.reviews[0].text}”</p>
              ) : null}
              {safeExternalUrl(place.url) ? (
                <a href={safeExternalUrl(place.url)} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-label-sm font-bold text-guaiamu-blue hover:underline">
                  Ver no Google <ExternalLink className="h-3 w-3" />
                </a>
              ) : null}
            </div>
          </div>
          <p className="mt-2 text-label-sm text-deep-navy/70">Fotos e avaliações: Google · exibidas com autorização</p>
        </div>
      ) : null}
      {placeLoading ? (
        <span className="absolute bottom-10 right-3 rounded-full bg-white/90 px-3 py-1.5 text-label-sm text-deep-navy/70 shadow-card">
          Buscando dados reais no Google...
        </span>
      ) : null}
    </div>
  );
}
