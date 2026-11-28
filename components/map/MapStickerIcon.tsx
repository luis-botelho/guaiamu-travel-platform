import type { MapStickerId } from "@/lib/types";
import { cn } from "@/lib/utils";

const COLORS: Record<MapStickerId, string> = {
  guaiamu: "#0969DA",
  gaivota: "#FFFFFF",
  tartaruga: "#38A878",
  barco: "#FF875C",
  restaurante: "#FF875C",
  guia: "#0969DA",
  tesouro: "#F5EBD4",
  recife: "#48C8F5",
  lua: "#F5EBD4",
};

/** Figurinhas desenhadas à mão para o mapa vivo do Guaiamu. */
export function MapStickerIcon({
  sticker,
  size = 40,
  className,
  label,
}: {
  sticker: MapStickerId;
  size?: number;
  className?: string;
  label?: string;
}) {
  const color = COLORS[sticker] ?? COLORS.guaiamu;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label={label ?? `Figurinha ${sticker}`}
      className={cn("drop-shadow-sm", className)}
    >
      <circle cx="24" cy="24" r="22" fill="#FFF8E8" stroke="#101F59" strokeWidth="2.5" />
      <g stroke="#101F59" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {sticker === "guaiamu" ? (
          <>
            <ellipse cx="24" cy="27" rx="12" ry="9" fill={color} />
            <circle cx="20" cy="21" r="2.2" fill="#101F59" stroke="none" />
            <circle cx="28" cy="21" r="2.2" fill="#101F59" stroke="none" />
            <path d="M13 25c-5-1-7-6-3-8 3-2 6 1 6 4" fill={color} />
            <path d="M35 25c5-1 7-6 3-8-3-2-6 1-6 4" fill={color} />
          </>
        ) : null}
        {sticker === "tartaruga" ? (
          <>
            <ellipse cx="23" cy="27" rx="10" ry="8" fill={color} />
            <path d="M16 25c4-4 10-4 14 0M18 30c4 3 8 3 11 0" fill="none" stroke="#FFF8E8" />
            <circle cx="35" cy="25" r="3.4" fill={color} />
            <path d="M15 33l-4 4M30 33l5 4M14 24l-5-2" />
          </>
        ) : null}
        {sticker === "gaivota" ? (
          <>
            <path d="M10 25c5-8 10-8 14 0 4-8 9-8 14 0" fill={color} />
            <path d="M24 25c0 6-2 10-5 13" fill="none" />
            <circle cx="28" cy="19" r="1.2" fill="#101F59" stroke="none" />
          </>
        ) : null}
        {sticker === "barco" ? (
          <>
            <path d="M11 30h26l-5 8H16z" fill={color} />
            <path d="M24 28V12M24 13l10 11H24z" fill="#FFF8E8" />
            <path d="M9 40c4 2 8 2 12 0 4 2 8 2 12 0 2 1 4 1 6 0" fill="none" stroke="#48C8F5" />
          </>
        ) : null}
        {sticker === "restaurante" ? (
          <>
            <path d="M15 12v10a4 4 0 008 0V12M19 12v24" fill="none" />
            <path d="M32 12c-3 3-4 7-4 11h7c0-4-1-8-3-11zM32 23v13" fill={color} />
          </>
        ) : null}
        {sticker === "guia" ? (
          <>
            <circle cx="24" cy="23" r="10" fill={color} />
            <path d="M20 28l3-8 5 5-8 3z" fill="#FFF8E8" />
            <path d="M24 33v6" />
          </>
        ) : null}
        {sticker === "tesouro" ? (
          <>
            <path d="M12 23h24v13H12z" fill={color} />
            <path d="M12 23c0-5 4-8 12-8s12 3 12 8" fill="#F5EBD4" />
            <path d="M21 23h6v6h-6z" fill="#FFF8E8" />
          </>
        ) : null}
        {sticker === "recife" ? (
          <>
            <path d="M24 39V18M24 27l-7-7M24 30l7-8M17 20l-4-4M31 22l4-5" fill="none" stroke={color} strokeWidth="4" />
            <path d="M12 40h24" stroke="#48C8F5" />
          </>
        ) : null}
        {sticker === "lua" ? (
          <>
            <path d="M29 12c-9 1-15 8-15 16s6 14 14 14c3 0 6-1 8-3-11 1-18-6-18-14 0-5 3-10 11-13z" fill={color} />
            <path d="M33 14l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#FFF8E8" stroke="none" />
          </>
        ) : null}
      </g>
    </svg>
  );
}
