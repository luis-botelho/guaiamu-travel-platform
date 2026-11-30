"use client";

import * as React from "react";
import { Layers, LocateFixed, Minus, Plus } from "lucide-react";
import { MapStickerIcon } from "@/components/map/MapStickerIcon";
import type { MapStickerId } from "@/lib/types";
import { cn } from "@/lib/utils";

export type MapItem = {
  id: string;
  title: string;
  subtitle?: string;
  price?: number;
  coordinates: [number, number];
  image: string;
  kind: "experiencia" | "lugar" | "travessia" | "post" | "guia" | "estabelecimento" | "pacote";
  sticker?: MapStickerId;
  href?: string;
  placeId?: string;
  creatorId?: string;
  rating?: number;
};

const BOUNDS = { minLng: -44.79, maxLng: -44.24, minLat: -23.14, maxLat: -22.92 };
const CENTER: [number, number] = [-44.68, -23.025];
const MAP_STYLES = ["mapbox://styles/mapbox/outdoors-v12", "mapbox://styles/mapbox/satellite-streets-v12"];

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function percent(coordinates: [number, number]) {
  const [lng, lat] = coordinates;
  const x = ((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * 100;
  const y = ((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) * 100;
  return {
    left: `${Math.min(94, Math.max(6, x))}%`,
    top: `${Math.min(92, Math.max(8, y))}%`,
  };
}

export function InteractiveMap({
  items,
  selectedId,
  onSelect,
  className,
  compact = false,
}: {
  items: MapItem[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  className?: string;
  compact?: boolean;
}) {
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const mapRef = React.useRef<import("mapbox-gl").Map | null>(null);
  const markersRef = React.useRef<import("mapbox-gl").Marker[]>([]);
  const onSelectRef = React.useRef(onSelect);
  const [zoom, setZoom] = React.useState(1);
  const [satellite, setSatellite] = React.useState(false);
  const [styleIndex, setStyleIndex] = React.useState(0);
  const [hasUserLocation, setHasUserLocation] = React.useState(false);
  const locationLabel = hasUserLocation ? "Minha localização" : "Centralizar mapa";

  React.useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  React.useEffect(() => {
    if (!token || !containerRef.current) return;
    let cancelled = false;

    import("mapbox-gl").then(({ default: mapboxgl }) => {
      if (cancelled || !containerRef.current) return;
      mapboxgl.accessToken = token;
      const map = new mapboxgl.Map({
        container: containerRef.current,
        style: MAP_STYLES[0],
        center: CENTER,
        zoom: compact ? 9.4 : 10.2,
        attributionControl: false,
        interactive: true,
      });
      map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), "top-right");
      mapRef.current = map;

      markersRef.current = items.map((item) => {
        const element = document.createElement("button");
        element.type = "button";
        element.setAttribute("aria-label", `Ver ${item.title}`);
        element.className = "guaiamu-map-marker";
        const dot = document.createElement("span");
        dot.className = "guaiamu-map-marker-dot";
        const label = document.createElement("span");
        label.className = "guaiamu-map-marker-label";
        label.textContent = item.price ? `R$ ${item.price.toFixed(0).replace(".", ",")}` : item.title.split(" ").slice(0, 2).join(" ");
        element.append(dot, label);
        element.addEventListener("click", (event) => {
          event.stopPropagation();
          onSelectRef.current?.(item.id);
        });
        return new mapboxgl.Marker({ element, anchor: "bottom" })
          .setLngLat(item.coordinates)
          .addTo(map);
      });
    });

    return () => {
      cancelled = true;
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [token, items, compact]);

  React.useEffect(() => {
    if (!selectedId || !mapRef.current) return;
    const item = items.find((item) => item.id === selectedId);
    if (item) {
      const reduce = prefersReducedMotion();
      mapRef.current.flyTo({
        center: item.coordinates,
        zoom: 12,
        essential: !reduce,
        duration: reduce ? 0 : 900,
      });
    }
  }, [selectedId, items]);

  const changeZoom = (delta: number) => {
    if (mapRef.current) {
      if (delta > 0) mapRef.current.zoomIn();
      else mapRef.current.zoomOut();
    } else {
      setZoom((current) => Math.min(1.7, Math.max(0.8, current + delta * 0.2)));
    }
  };

  const centerFallback = () => {
    if (mapRef.current) {
      const reduce = prefersReducedMotion();
      mapRef.current.flyTo({ center: CENTER, zoom: 11, essential: !reduce, duration: reduce ? 0 : 900 });
    } else {
      setZoom(1);
    }
  };

  const locate = () => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      centerFallback();
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setHasUserLocation(true);
        if (mapRef.current) {
          const reduce = prefersReducedMotion();
          mapRef.current.flyTo({
            center: [coords.longitude, coords.latitude],
            zoom: 11,
            essential: !reduce,
            duration: reduce ? 0 : 900,
          });
        }
      },
      () => centerFallback(),
      { enableHighAccuracy: false, timeout: 5000, maximumAge: 60000 },
    );
  };

  const cycleLayers = () => {
    if (mapRef.current) {
      setStyleIndex((current) => {
        const next = (current + 1) % MAP_STYLES.length;
        mapRef.current?.setStyle(MAP_STYLES[next]);
        return next;
      });
    } else {
      setSatellite((current) => !current);
    }
  };

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-[#c9e7ef]", className)}>
      {token ? (
        <div ref={containerRef} role="group" className="absolute inset-0" aria-label="Mapa interativo Mapbox" />
      ) : (
        <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#d7f3fa] via-[#9bd8e8] to-[#63bcd7]">
          <div
            className="absolute inset-0 origin-center transition-transform duration-500"
            style={{ transform: `scale(${zoom})` }}
          >
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <linearGradient id="ocean" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={satellite ? "#2d6b78" : "#dff7fb"} />
                  <stop offset="100%" stopColor={satellite ? "#164b5d" : "#72c8e0"} />
                </linearGradient>
                <linearGradient id="land" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8dcf95" />
                  <stop offset="100%" stopColor="#4c9b72" />
                </linearGradient>
                <pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse">
                  <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="0.2" />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#ocean)" />
              <rect width="100" height="100" fill="url(#grid)" />
              <path d="M12 24 Q20 30 28 24 M16 40 Q33 50 46 34 M38 54 Q56 64 72 46" fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.35" strokeDasharray="2 2" />
              <path d="M0 0 L27 0 Q31 12 24 23 L20 43 Q27 51 17 67 L11 100 L0 100 Z" fill="url(#land)" />
              <path d="M49 20 Q59 12 70 19 Q79 28 67 38 Q55 41 49 20 Z" fill="url(#land)" />
              <path d="M50 73 Q58 59 73 62 Q91 61 97 78 Q92 97 72 98 Q55 95 50 73 Z" fill="url(#land)" />
              <circle cx="41" cy="29" r="1.7" fill="#6fbd83" />
              <circle cx="45" cy="31" r="1.2" fill="#6fbd83" />
              <text x="4" y="18" fontSize="3.4" fontWeight="700" fill="#2d6f57" letterSpacing="0.5">ANGRA DOS REIS</text>
              <text x="52" y="25" fontSize="2.5" fontWeight="700" fill="#2d6f57">Ilha da Gipóia</text>
              <text x="59" y="79" fontSize="3.4" fontWeight="800" fill="#2d6f57" letterSpacing="0.6">ILHA GRANDE</text>
              <text x="66" y="87" fontSize="2.4" fill="#2d6f57">Vila do Abraão</text>
            </svg>

            {items.map((item) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelect?.(item.id)}
                  style={percent(item.coordinates)}
                  aria-label={`Ver ${item.title}`}
                  className={cn(
                    "absolute z-10 flex -translate-x-1/2 -translate-y-full flex-col items-center transition-transform active:scale-95",
                    active ? "scale-110" : "hover:scale-105",
                  )}
                >
                  <span className={cn("relative flex items-center gap-1.5 rounded-full px-2 py-1.5 text-label-sm font-bold shadow-float", active ? "bg-guaiamu-blue text-white" : "bg-white text-deep-navy")}>
                    {active ? <span className="absolute inset-0 animate-ping rounded-full bg-guaiamu-blue/60" /> : null}
                    <span className="relative flex items-center gap-1.5">
                      {item.sticker ? <MapStickerIcon sticker={item.sticker} size={26} label={`Figurinha ${item.title}`} /> : <span className={cn("h-1.5 w-1.5 rounded-full", active ? "bg-ocean-blue" : "bg-coral")} />}
                      {item.price ? `R$ ${item.price.toFixed(0).replace(".", ",")}` : item.title.split(" ").slice(0, 2).join(" ")}
                    </span>
                  </span>
                  <span className={cn("h-2 w-0.5", active ? "bg-guaiamu-blue" : "bg-white/80")} />
                </button>
              );
            })}
          </div>
          <span className="pointer-events-none absolute bottom-2 left-3 rounded-full bg-white/80 px-2 py-1 text-[11px] font-semibold text-deep-navy/70 backdrop-blur-sm">
            Mapa náutico Guaiamu · modo demonstração
          </span>
        </div>
      )}

      <div className="absolute right-3 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-2">
        <button type="button" aria-label="Camadas do mapa" onClick={cycleLayers} className="map-control">
          <Layers className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
        <button type="button" aria-label={locationLabel} title={locationLabel} onClick={locate} className="map-control">
          <LocateFixed className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
        <div className="overflow-hidden rounded-xl bg-white shadow-card ring-1 ring-deep-navy/5">
          <button type="button" aria-label="Aumentar zoom" onClick={() => changeZoom(1)} className="flex h-11 w-11 items-center justify-center text-deep-navy hover:bg-coastal-mist">
            <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
          <span className="mx-auto block h-px w-5 bg-coastal-line" aria-hidden="true" />
          <button type="button" aria-label="Diminuir zoom" onClick={() => changeZoom(-1)} className="flex h-11 w-11 items-center justify-center text-deep-navy hover:bg-coastal-mist">
            <Minus className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
