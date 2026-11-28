"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Clock,
  Compass,
  Layers,
  MapPin,
  MessageCircle,
  Navigation,
  Plus,
  ShieldCheck,
  Star,
} from "lucide-react";
import { useApp } from "@/app/providers";
import {
  CREATORS,
  EXPERIENCES,
  PACKAGES,
  PLACES,
  POSTS,
  getCreator,
  getReviewsFor,
} from "@/lib/data";
import type { MapStickerId, Review } from "@/lib/types";
import { InteractiveMap, type MapItem } from "@/components/map/InteractiveMap";
import { GoogleMapLayer } from "@/components/map/GoogleMapLayer";
import { MapStickerIcon } from "@/components/map/MapStickerIcon";
import { Stars } from "@/components/community/Stars";
import { ReviewForm } from "@/components/community/ReviewForm";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";
import { SearchBar } from "@/components/search/SearchBar";
import { FilterSheet } from "@/components/filters/FilterSheet";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const CHIPS = [
  { id: "todos", label: "Tudo" },
  { id: "historias", label: "Histórias" },
  { id: "guias", label: "Guias" },
  { id: "gastronomia", label: "Restaurantes" },
  { id: "pousadas", label: "Hospedagem" },
  { id: "praias", label: "Praias" },
  { id: "lanchas", label: "Passeios" },
  { id: "pacotes", label: "Pacotes" },
] as const;

type ChipId = (typeof CHIPS)[number]["id"];

const STICKER_BY_KIND: Record<string, MapStickerId> = {
  guia: "guia",
  restaurante: "restaurante",
  pousada: "lua",
  comercio: "barco",
  operador: "barco",
};

const ALL_ITEMS: MapItem[] = [
  ...POSTS.map((post) => ({
    id: post.id,
    title: post.title,
    subtitle: `${post.authorName} · ${post.placeName}`,
    image: post.cover,
    coordinates: post.coordinates,
    sticker: post.sticker,
    kind: "post" as const,
    creatorId: post.authorId,
    href: `/post/${post.id}`,
  })),
  ...CREATORS.map((creator) => ({
    id: creator.id,
    title: creator.name,
    subtitle: creator.tagline,
    image: creator.cover,
    coordinates: creator.coordinates,
    sticker: STICKER_BY_KIND[creator.kind] ?? "guaiamu",
    kind: (creator.kind === "guia" ? "guia" : "estabelecimento") as MapItem["kind"],
    creatorId: creator.id,
    placeId: creator.placeId,
    rating: creator.rating,
    href: creator.kind === "guia" && creator.guideId ? `/guide/${creator.guideId}` : `/business/${creator.id}`,
  })),
  ...PACKAGES.map((pkg) => ({
    id: pkg.id,
    title: pkg.title,
    subtitle: pkg.summary,
    price: pkg.price,
    image: pkg.image,
    coordinates: pkg.coordinates,
    sticker: "barco" as const,
    kind: "pacote" as const,
    creatorId: pkg.creatorId,
    rating: pkg.rating,
    href: `/packages#${pkg.id}`,
  })),
  ...EXPERIENCES.map((experience) => ({
    id: experience.id,
    title: experience.title,
    subtitle: experience.location,
    price: experience.price,
    coordinates: experience.coordinates,
    image: experience.image,
    sticker: "recife" as const,
    kind: "experiencia" as const,
    href: `/experience/${experience.id}`,
  })),
  ...PLACES.map((place) => ({
    id: place.id,
    title: place.name,
    subtitle: place.subtitle,
    coordinates: place.coordinates,
    image: place.image,
    sticker: "gaivota" as const,
    kind: "lugar" as const,
    href: `/search?q=${encodeURIComponent(place.name)}`,
  })),
];

function targetFor(item: MapItem): { id: string; type: Review["targetType"]; name: string } | null {
  const creator = item.creatorId ? getCreator(item.creatorId) : undefined;
  if (item.kind === "guia") return { id: item.creatorId ?? item.id, type: "guia", name: item.title };
  if (item.kind === "estabelecimento") return { id: item.creatorId ?? item.id, type: "estabelecimento", name: item.title };
  if (item.kind === "pacote") return { id: item.id, type: "pacote", name: item.title };
  if (item.kind === "experiencia") return { id: item.id, type: "experiencia", name: item.title };
  if (creator) return { id: creator.id, type: creator.kind === "guia" ? "guia" : "estabelecimento", name: creator.name };
  return null;
}

export default function MapPage() {
  const { addToTrip, isSaved, toggleSave, mapLayer, setMapLayer, myReviews, showToast } = useApp();
  const [chip, setChip] = React.useState<ChipId>("todos");
  const [selectedId, setSelectedId] = React.useState<string | null>("post-lagoa-azul-antes-das-onze");
  const [filtersOpen, setFiltersOpen] = React.useState(false);
  const [reviewOpen, setReviewOpen] = React.useState(false);

  React.useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (hash && ALL_ITEMS.some((item) => item.id === hash)) setSelectedId(hash);
  }, []);

  const items = React.useMemo(() => {
    if (chip === "todos") return ALL_ITEMS;
    if (chip === "historias") return ALL_ITEMS.filter((item) => item.kind === "post");
    if (chip === "guias") return ALL_ITEMS.filter((item) => item.kind === "guia");
    if (chip === "pacotes") return ALL_ITEMS.filter((item) => item.kind === "pacote");
    if (chip === "gastronomia") {
      return ALL_ITEMS.filter((item) => {
        const creator = item.creatorId ? getCreator(item.creatorId) : undefined;
        return creator?.category === "gastronomia" || item.id === "rest-canto-caiçara";
      });
    }
    if (chip === "pousadas") {
      return ALL_ITEMS.filter((item) => getCreator(item.creatorId ?? "")?.kind === "pousada");
    }
    const categoryMap: Partial<Record<ChipId, string>> = {
      praias: "praias",
      lanchas: "lanchas",
    };
    const category = categoryMap[chip];
    if (!category) return ALL_ITEMS;
    return ALL_ITEMS.filter((item) => {
      const experience = EXPERIENCES.find((entry) => entry.id === item.id);
      const place = PLACES.find((entry) => entry.id === item.id);
      return experience?.category === category || place?.category === category;
    });
  }, [chip]);

  const selected = items.find((item) => item.id === selectedId) ?? null;
  const reviewTarget = selected ? targetFor(selected) : null;
  const reviews = reviewTarget
    ? [...getReviewsFor(reviewTarget.id), ...myReviews.filter((review) => review.targetId === reviewTarget.id)]
    : [];
  const saved = selected ? isSaved(selected.id) : false;

  return (
    <div className="relative">
      <div className="space-y-3 bg-white/95 px-4 py-3 backdrop-blur-md">
        <SearchBar placeholder="Buscar ilhas, guias, histórias ou restaurantes..." onFilters={() => setFiltersOpen(true)} />
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
          {CHIPS.map((option) => (
            <button
              key={option.id}
              onClick={() => {
                setChip(option.id);
                setSelectedId(null);
              }}
              className={cn(
                "guaiamu-chip border text-label-sm",
                chip === option.id ? "border-guaiamu-blue bg-primary-soft text-guaiamu-blue" : "border-coastal-line bg-white text-deep-navy/60",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-[calc(100vh-14.5rem)] min-h-[420px]">
        {mapLayer === "google" ? (
          <GoogleMapLayer items={items} selectedId={selectedId} onSelect={setSelectedId} />
        ) : (
          <InteractiveMap items={items} selectedId={selectedId} onSelect={setSelectedId} />
        )}

        <div className="pointer-events-none absolute left-3 top-3 z-20 flex max-w-[16rem] items-start gap-2 rounded-2xl bg-white/95 p-2.5 shadow-card ring-1 ring-deep-navy/5 backdrop-blur-md">
          <GuaiamuMascot pose="navigator" size={40} label="Guaiamu Navegador" className="shrink-0" />
          <div>
            <p className="font-display text-label-sm font-bold text-guaiamu-blue">Mapa vivo da comunidade</p>
            <p className="mt-0.5 text-label-sm leading-snug text-deep-navy/65">
              Toque numa figurinha para abrir a história, o guia ou o restaurante por trás do ponto.
            </p>
          </div>
        </div>

        <div className="absolute right-3 top-3 z-20 flex gap-1 rounded-full bg-white/95 p-1 shadow-card ring-1 ring-deep-navy/5 backdrop-blur-md">
          <button
            onClick={() => setMapLayer("ilustrado")}
            aria-pressed={mapLayer === "ilustrado"}
            className={cn(
              "flex h-9 items-center gap-1 rounded-full px-3 font-display text-label-sm font-bold transition",
              mapLayer === "ilustrado" ? "bg-guaiamu-blue text-white" : "text-deep-navy/60 hover:bg-primary-soft",
            )}
          >
            <Compass className="h-3.5 w-3.5" /> Figurinhas
          </button>
          <button
            onClick={() => setMapLayer("google")}
            aria-pressed={mapLayer === "google"}
            className={cn(
              "flex h-9 items-center gap-1 rounded-full px-3 font-display text-label-sm font-bold transition",
              mapLayer === "google" ? "bg-guaiamu-blue text-white" : "text-deep-navy/60 hover:bg-primary-soft",
            )}
          >
            <Layers className="h-3.5 w-3.5" /> Google
          </button>
        </div>

        <button
          onClick={() => showToast("Busca refeita nesta área do mapa.")}
          className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-2 font-display text-label-md font-bold text-guaiamu-blue shadow-float ring-1 ring-guaiamu-blue/15 active:scale-95"
        >
          <span className="inline-flex items-center gap-1.5">
            <Navigation className="h-3.5 w-3.5" />
            Refazer busca nesta área
          </span>
        </button>
      </div>

      <FilterSheet open={filtersOpen} onClose={() => setFiltersOpen(false)} />

      <BottomSheet
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        title={selected?.title ?? "Ponto do mapa"}
        subtitle={selected?.subtitle}
      >
        {selected ? (
          <>
            <div className="relative mb-3 h-36 overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selected.image} alt={selected.title} className="h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-deep-navy/75 to-transparent" />
              <div className="absolute bottom-2 left-3 flex items-center gap-2 text-white">
                {selected.sticker ? <MapStickerIcon sticker={selected.sticker} size={34} label={`Figurinha ${selected.title}`} /> : null}
                {selected.rating ? (
                  <Badge tone="glass">
                    <Star className="h-3 w-3 fill-coral text-coral" />
                    {selected.rating.toFixed(1)}
                  </Badge>
                ) : null}
                {selected.price ? <Badge tone="glass">R$ {selected.price.toFixed(0).replace(".", ",")}</Badge> : null}
              </div>
            </div>

            <p className="font-display text-label-sm font-bold uppercase tracking-wide text-guaiamu-blue">
              {selected.kind === "post" ? "História da comunidade" : selected.kind === "guia" ? "Guia verificado" : selected.kind === "estabelecimento" ? "Negócio local" : selected.kind === "pacote" ? "Pacote do guia" : "Ponto da baía"}
            </p>
            <p className="mt-1 text-body-sm leading-relaxed text-deep-navy/70">
              {selected.kind === "post"
                ? POSTS.find((post) => post.id === selected.id)?.excerpt
                : selected.subtitle}
            </p>

            {selected.kind === "guia" ? (
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-secondary-container px-3 py-2 text-label-sm text-on-secondary-container">
                <ShieldCheck className="h-4 w-4" /> Cadastur verificado · atende em português e inglês
              </div>
            ) : null}

            {reviews.length > 0 ? (
              <div className="mt-3 rounded-xl bg-coastal-mist p-3">
                <div className="flex items-center justify-between gap-2">
                  <Stars value={reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length} showValue />
                  <span className="text-label-sm text-deep-navy/50">{reviews.length} avaliação(ões) da comunidade</span>
                </div>
                <p className="mt-2 line-clamp-2 text-body-sm italic text-deep-navy/65">“{reviews[0].text}”</p>
              </div>
            ) : null}

            <div className="mt-3 flex items-center gap-2 rounded-xl bg-coastal-mist px-3 py-2 text-body-sm text-deep-navy/70">
              <Clock className="h-4 w-4 text-guaiamu-blue" />
              Melhor horário: 10h às 13h · confirme a maré com o guia
            </div>

            <div className="mt-3 flex gap-2">
              <Button fullWidth onClick={() => showToast("Rota traçada até o ponto no mapa.")} className="!px-3">
                <MapPin className="h-4 w-4" /> Como chegar
              </Button>
              <Button variant="soft" onClick={() => selected && addToTrip(selected.id)} aria-label="Adicionar ao roteiro">
                <Plus className="h-4 w-4" />
              </Button>
              <Button
                variant="soft"
                onClick={() => selected && toggleSave(selected.id)}
                aria-label="Salvar nos favoritos"
                className={saved ? "!text-coral" : undefined}
              >
                <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
              </Button>
              {reviewTarget ? (
                <Button variant="soft" onClick={() => setReviewOpen(true)} aria-label="Avaliar">
                  <Star className="h-4 w-4" />
                </Button>
              ) : null}
            </div>

            {selected.href ? (
              <Link href={selected.href} className="guaiamu-primary mt-3 w-full">
                {selected.kind === "post" ? "Ler história completa" : selected.kind === "pacote" ? "Ver pacote" : "Ver perfil completo"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : null}
            {selected.kind === "guia" || selected.kind === "estabelecimento" ? (
              <Link href={`/messages`} className="guaiamu-secondary mt-2 w-full">
                <MessageCircle className="h-4 w-4" /> Conversar com {selected.title.split(" ")[0]}
              </Link>
            ) : null}
          </>
        ) : null}
      </BottomSheet>

      {reviewTarget ? (
        <ReviewForm
          open={reviewOpen}
          onClose={() => setReviewOpen(false)}
          targetId={reviewTarget.id}
          targetType={reviewTarget.type}
          targetName={reviewTarget.name}
        />
      ) : null}
    </div>
  );
}
