"use client";

import * as React from "react";
import { ExternalLink, Loader2, Star } from "lucide-react";
import type { MapItem } from "@/components/map/InteractiveMap";
import { cn } from "@/lib/utils";

type GoogleMaps = {
  Map: new (element: HTMLElement, options: Record<string, unknown>) => GoogleMap;
  marker: {
    AdvancedMarkerElement: new (options: Record<string, unknown>) => GoogleMarker;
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

function loadGoogleMaps(key: string): Promise<GoogleMaps> {
  if (window.google?.maps) return Promise.resolve(window.google.maps);
  if (window.__guaiamuGoogleMaps) return window.__guaiamuGoogleMaps;

  window.__guaiamuGoogleMaps = new Promise<GoogleMaps>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&libraries=marker&loading=async`;
    script.async = true;
    script.onload = () => (window.google ? resolve(window.google.maps) : reject(new Error("Maps indisponível")));
    script.onerror = () => reject(new Error("Falha ao carregar o Google Maps"));
    document.head.appendChild(script);
  });

  return window.__guaiamuGoogleMaps;
}

export function GoogleMapLayer({
  items,
  selectedId,
  onSelect,
  className,
}: {
  items: MapItem[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  className?: string;
}) {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const mapRef = React.useRef<GoogleMap | null>(null);
  const markersRef = React.useRef<GoogleMarker[]>([]);
  const onSelectRef = React.useRef(onSelect);
  const [status, setStatus] = React.useState<"loading" | "ready" | "error">(key ? "loading" : "error");
  const [place, setPlace] = React.useState<PlaceDetails | null>(null);
  const [placeLoading, setPlaceLoading] = React.useState(false);

  React.useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  React.useEffect(() => {
    if (!key || !containerRef.current) return;
    let cancelled = false;

    loadGoogleMaps(key)
      .then((maps) => {
        if (cancelled || !containerRef.current) return;
        const map = new maps.Map(containerRef.current, {
          center: CENTER,
          zoom: 11,
          mapId: "DEMO_MAP_ID",
          styles: MAP_STYLE,
          disableDefaultUI: false,
          clickableIcons: false,
        });
        mapRef.current = map;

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

        setStatus("ready");
      })
      .catch(() => setStatus("error"));

    return () => {
      cancelled = true;
      markersRef.current.forEach((marker) => (marker.map = null));
      markersRef.current = [];
      mapRef.current = null;
    };
  }, [key, items]);

  React.useEffect(() => {
    if (!mapRef.current || !selectedId) return;
    const item = items.find((entry) => entry.id === selectedId);
    if (!item) return;
    mapRef.current.panTo({ lat: item.coordinates[1], lng: item.coordinates[0] });
    mapRef.current.setZoom(13);

    if (!item.placeId) {
      setPlace(null);
      return;
    }

    let cancelled = false;
    setPlaceLoading(true);
    fetch(`/api/places/details?placeId=${encodeURIComponent(item.placeId)}`)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("Places indisponível"))))
      .then((data: PlaceDetails) => {
        if (!cancelled) setPlace(data);
      })
      .catch(() => {
        if (!cancelled) setPlace(null);
      })
      .finally(() => {
        if (!cancelled) setPlaceLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedId, items]);

  if (!key || status === "error") {
    return (
      <div className={cn("flex h-full w-full items-center justify-center bg-warm-sand p-6 text-center", className)}>
        <div>
          <p className="font-display text-headline-sm font-bold text-deep-navy">Google Maps não configurado</p>
          <p className="mt-1 max-w-sm text-body-sm text-deep-navy/60">
            Volte para o mapa ilustrado ou configure <code className="font-mono-num text-label-sm">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> em <code className="font-mono-num text-label-sm">.env.local</code>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-[#bfe8f2]", className)}>
      <div ref={containerRef} className="absolute inset-0" aria-label="Mapa interativo Google Maps" />
      {status === "loading" ? (
        <div className="absolute inset-0 flex items-center justify-center bg-white/70">
          <Loader2 className="h-6 w-6 animate-spin text-guaiamu-blue" />
        </div>
      ) : null}
      <span className="pointer-events-none absolute bottom-2 left-3 rounded-full bg-white/90 px-2.5 py-1 font-display text-[10px] font-semibold text-deep-navy/70 backdrop-blur-sm">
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
              {place.address ? <p className="truncate text-label-sm text-deep-navy/50">{place.address}</p> : null}
              {place.rating ? (
                <p className="mt-1 flex items-center gap-1 text-label-sm font-bold text-deep-navy">
                  <Star className="h-3.5 w-3.5 fill-coral text-coral" />
                  {place.rating.toFixed(1)} <span className="font-normal text-deep-navy/50">({place.userRatingCount})</span>
                </p>
              ) : null}
              {place.reviews?.[0] ? (
                <p className="mt-1 line-clamp-2 text-label-sm italic text-deep-navy/60">“{place.reviews[0].text}”</p>
              ) : null}
              {place.url ? (
                <a href={place.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 font-display text-label-sm font-bold text-guaiamu-blue hover:underline">
                  Ver no Google <ExternalLink className="h-3 w-3" />
                </a>
              ) : null}
            </div>
          </div>
          <p className="mt-2 text-[10px] text-deep-navy/40">Fotos e avaliações: Google · exibidas com autorização</p>
        </div>
      ) : null}
      {placeLoading ? (
        <span className="absolute bottom-10 right-3 rounded-full bg-white/90 px-3 py-1.5 text-label-sm text-deep-navy/60 shadow-card">
          Buscando dados reais no Google...
        </span>
      ) : null}
    </div>
  );
}
