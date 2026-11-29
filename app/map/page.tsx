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
  LOCAL_AUTHOR,
  PACKAGES,
  PLACES,
  POSTS,
  getCreator,
  getReviewsFor,
  normalizeLocalPost,
  normalizeLocalPackage,
} from "@/lib/data";
import type { CommunityPost, MapStickerId, Review, ServicePackage } from "@/lib/types";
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

type CycleMapItem = MapItem & {
  excerpt?: string;
  local?: boolean;
  ratingCount?: number;
};

type ReviewTarget = { id: string; type: Review["targetType"]; name: string };

const STICKER_BY_KIND: Record<string, MapStickerId> = {
  guia: "guia",
  restaurante: "restaurante",
  pousada: "lua",
  comercio: "barco",
  operador: "barco",
};

const DEFAULT_SELECTED_ID = "lagoa-azul-antes-das-onze";
const hasGoogleKey = Boolean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);

function decodeId(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function postItem(post: CommunityPost): CycleMapItem {
  const isLocal = post.authorId === LOCAL_AUTHOR.id;
  return {
    id: post.id,
    title: post.title,
    subtitle: `${post.authorName} · ${post.placeName}${isLocal ? " · neste navegador" : ""}`,
    excerpt: isLocal ? `Local aproximado: ${post.placeName}. História salva neste navegador.` : post.excerpt,
    image: post.cover,
    coordinates: post.coordinates,
    sticker: post.sticker,
    kind: "post",
    // Autor local nunca é apresentado como guia/estabelecimento de terceiros.
    creatorId: isLocal ? undefined : post.authorId,
    href: `/post/${encodeURIComponent(post.id)}`,
    local: isLocal,
  };
}

function packageItem(pkg: ServicePackage, myReviews: Review[]): CycleMapItem {
  const isLocal = pkg.creatorId === LOCAL_AUTHOR.id;
  const localReviews = isLocal ? myReviews.filter((review) => review.targetId === pkg.id) : [];
  const rating = isLocal
    ? localReviews.length > 0
      ? localReviews.reduce((sum, review) => sum + review.rating, 0) / localReviews.length
      : 0
    : pkg.rating;

  return {
    id: pkg.id,
    title: pkg.title,
    subtitle: isLocal ? `${pkg.summary} · salvo neste navegador` : pkg.summary,
    price: pkg.price,
    image: pkg.image,
    coordinates: pkg.coordinates,
    sticker: "barco",
    kind: "pacote",
    creatorId: pkg.creatorId,
    rating,
    ratingCount: isLocal ? localReviews.length : pkg.reviews,
    href: `/packages#${encodeURIComponent(pkg.id)}`,
    local: isLocal,
  };
}

function buildAllItems(myPosts: CommunityPost[], myPackages: ServicePackage[], myReviews: Review[]): CycleMapItem[] {
  const localPosts = myPosts.map(normalizeLocalPost).filter((post): post is CommunityPost => post !== null);
  const localPackages = myPackages.map(normalizeLocalPackage).filter((pkg): pkg is ServicePackage => pkg !== null);
  const localPostIds = new Set(localPosts.map((post) => post.id));
  const localPackageIds = new Set(localPackages.map((pkg) => pkg.id));

  const items: CycleMapItem[] = [
    ...localPosts.map(postItem),
    ...localPackages.map((pkg) => packageItem(pkg, myReviews)),
    ...POSTS.filter((post) => !localPostIds.has(post.id)).map(postItem),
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
    ...PACKAGES.filter((pkg) => !localPackageIds.has(pkg.id)).map((pkg) => packageItem(pkg, myReviews)),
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

  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

function targetFor(item: CycleMapItem): ReviewTarget | null {
  const creator = item.creatorId ? getCreator(item.creatorId) : undefined;
  if (item.kind === "post") {
    if (!creator) return null;
    return { id: creator.id, type: creator.kind === "guia" ? "guia" : "estabelecimento", name: creator.name };
  }
  if (item.kind === "guia" || item.kind === "estabelecimento") {
    return { id: item.creatorId ?? item.id, type: item.kind, name: item.title };
  }
  if (item.kind === "pacote") return { id: item.id, type: "pacote", name: item.title };
  if (item.kind === "experiencia") return { id: item.id, type: "experiencia", name: item.title };
  return null;
}

function requestedIdFromLocation(): string | undefined {
  if (typeof window === "undefined") return undefined;
  const params = new URLSearchParams(window.location.search);
  const place = params.get("place");
  if (place) return decodeId(place);
  const hash = window.location.hash.startsWith("#") ? window.location.hash.slice(1) : "";
  return hash ? decodeId(hash) : undefined;
}

function writeSelection(id: string) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (url.searchParams.get("place") === id && !url.hash) return;
  url.searchParams.set("place", id);
  url.hash = "";
  // Preserva o estado do histórico usado pelo router do Next.js.
  window.history.pushState(window.history.state, "", `${url.pathname}${url.search}`);
}

function clearSelectionFromLocation() {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (!url.searchParams.has("place") && !url.hash) return;
  url.searchParams.delete("place");
  url.hash = "";
  window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}`);
}

export default function MapPage() {
  const { addToTrip, isSaved, toggleSave, mapLayer, setMapLayer, myReviews, myPosts, myPackages, showToast } = useApp();
  const [chip, setChip] = React.useState<ChipId>("todos");
  const [selectedId, setSelectedId] = React.useState<string | null>(DEFAULT_SELECTED_ID);
  const [filtersOpen, setFiltersOpen] = React.useState(false);
  const [reviewTarget, setReviewTarget] = React.useState<ReviewTarget | null>(null);
  const [reviewOpen, setReviewOpen] = React.useState(false);

  const allItems = React.useMemo(
    () => buildAllItems(myPosts, myPackages, myReviews),
    [myPosts, myPackages, myReviews],
  );

  // Precedência: ?place= > #id > estado padrão. IDs são validados contra ALL_ITEMS.
  React.useEffect(() => {
    function applyFromLocation() {
      const requested = requestedIdFromLocation();
      if (requested !== undefined) {
        const valid = allItems.find((item) => item.id === requested);
        setSelectedId(valid ? valid.id : null);
        return;
      }
      setSelectedId((current) => (current && allItems.some((item) => item.id === current) ? current : null));
    }

    applyFromLocation();
    window.addEventListener("hashchange", applyFromLocation);
    window.addEventListener("popstate", applyFromLocation);
    return () => {
      window.removeEventListener("hashchange", applyFromLocation);
      window.removeEventListener("popstate", applyFromLocation);
    };
  }, [allItems]);

  const items = React.useMemo(() => {
    if (chip === "todos") return allItems;
    if (chip === "historias") return allItems.filter((item) => item.kind === "post");
    if (chip === "guias") return allItems.filter((item) => item.kind === "guia");
    if (chip === "pacotes") return allItems.filter((item) => item.kind === "pacote");
    if (chip === "gastronomia") {
      return allItems.filter((item) => {
        const creator = item.creatorId ? getCreator(item.creatorId) : undefined;
        return creator?.category === "gastronomia" || item.id === "rest-canto-caiçara";
      });
    }
    if (chip === "pousadas") {
      return allItems.filter((item) => getCreator(item.creatorId ?? "")?.kind === "pousada");
    }
    const categoryMap: Partial<Record<ChipId, string>> = {
      praias: "praias",
      lanchas: "lanchas",
    };
    const category = categoryMap[chip];
    if (!category) return allItems;
    return allItems.filter((item) => {
      const experience = EXPERIENCES.find((entry) => entry.id === item.id);
      const place = PLACES.find((entry) => entry.id === item.id);
      return experience?.category === category || place?.category === category;
    });
  }, [allItems, chip]);

  const selected = items.find((item) => item.id === selectedId) ?? null;
  const selectedTarget = selected ? targetFor(selected) : null;
  const selectedReviews = selectedTarget
    ? [...getReviewsFor(selectedTarget.id), ...myReviews.filter((review) => review.targetId === selectedTarget.id)]
    : [];
  const saved = selected ? isSaved(selected.id) : false;
  const activeLayer = hasGoogleKey ? mapLayer : "ilustrado";

  function selectItem(id: string) {
    setSelectedId(id);
    writeSelection(id);
  }

  function closeSelection() {
    setSelectedId(null);
    clearSelectionFromLocation();
  }

  function openReview(item: CycleMapItem) {
    const target = targetFor(item);
    if (!target) return;
    // A avaliação tem contexto próprio: nunca abre um sheet dentro do sheet do mapa.
    setReviewTarget(target);
    closeSelection();
    setReviewOpen(true);
  }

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
                closeSelection();
              }}
              className={cn(
                "guaiamu-chip h-11 border text-label-sm",
                chip === option.id ? "border-guaiamu-blue bg-primary-soft text-guaiamu-blue" : "border-coastal-line bg-white text-deep-navy/70",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-[calc(100vh-14.5rem)] min-h-[420px]">
        {activeLayer === "google" ? (
          <GoogleMapLayer items={items} selectedId={selectedId} onSelect={selectItem} />
        ) : (
          <InteractiveMap items={items} selectedId={selectedId} onSelect={selectItem} />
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
            aria-pressed={activeLayer === "ilustrado"}
            className={cn(
              "flex h-11 items-center gap-1 rounded-full px-3 font-display text-label-sm font-bold transition",
              activeLayer === "ilustrado" ? "bg-guaiamu-blue text-white" : "text-deep-navy/70 hover:bg-primary-soft",
            )}
          >
            <Compass className="h-3.5 w-3.5" /> Figurinhas
          </button>
          <button
            type="button"
            onClick={() => {
              if (!hasGoogleKey) return;
              setMapLayer("google");
            }}
            disabled={!hasGoogleKey}
            aria-disabled={!hasGoogleKey}
            title={!hasGoogleKey ? "Camada disponível em breve" : undefined}
            className={cn(
              "flex h-11 items-center gap-1 rounded-full px-3 font-display text-label-sm font-bold transition",
              activeLayer === "google" ? "bg-guaiamu-blue text-white" : "text-deep-navy/70 hover:bg-primary-soft",
              !hasGoogleKey && "cursor-not-allowed opacity-50 hover:bg-transparent",
            )}
          >
            <Layers className="h-3.5 w-3.5" /> {hasGoogleKey ? "Google" : "Camada disponível em breve"}
          </button>
        </div>

        <button
          onClick={() => showToast("Busca local refeita nesta área do mapa.")}
          className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 flex h-11 items-center whitespace-nowrap rounded-full bg-white px-4 font-display text-label-md font-bold text-guaiamu-blue shadow-float ring-1 ring-guaiamu-blue/15 active:scale-95"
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
        onClose={closeSelection}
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
                {selected.rating && selected.rating > 0 ? (
                  <Badge tone="glass">
                    <Star className="h-3 w-3 fill-coral-ink text-coral-ink" />
                    {selected.rating.toFixed(1)}
                  </Badge>
                ) : null}
                {selected.price ? <Badge tone="glass">R$ {selected.price.toFixed(0).replace(".", ",")}</Badge> : null}
              </div>
            </div>

            <p className="font-display text-label-sm font-bold uppercase tracking-wide text-guaiamu-blue">
              {selected.kind === "post"
                ? selected.local ? "História neste navegador" : "História da comunidade"
                : selected.kind === "guia" ? "Guia do caderno"
                : selected.kind === "estabelecimento" ? "Negócio local"
                : selected.kind === "pacote" ? selected.local ? "Pacote neste navegador" : "Pacote do guia" : "Ponto da baía"}
            </p>
            <p className="mt-1 text-body-sm leading-relaxed text-deep-navy/70">
              {selected.excerpt ?? selected.subtitle}
            </p>

            {selected.local ? (
              <p className="mt-2 rounded-xl bg-primary-soft px-3 py-2 text-label-sm leading-relaxed text-deep-navy/65">
                {selected.kind === "post"
                  ? "História e local aproximado salvos neste navegador."
                  : "Pacote e ponto aproximado salvos neste navegador."} Nada foi enviado a um servidor.
              </p>
            ) : null}

            {selected.kind === "guia" ? (
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-secondary-container px-3 py-2 text-label-sm text-on-secondary-container">
                <ShieldCheck className="h-4 w-4" /> Cadastur: exemplo não validado · idiomas ilustrativos
              </div>
            ) : null}

            {selectedReviews.length > 0 ? (
              <div className="mt-3 rounded-xl bg-coastal-mist p-3">
                <div className="flex items-center justify-between gap-2">
                  <Stars value={selectedReviews.reduce((sum, review) => sum + review.rating, 0) / selectedReviews.length} showValue />
                  <span className="text-label-sm text-deep-navy/70">{selectedReviews.length} avaliação(ões) da comunidade</span>
                </div>
                <p className="mt-2 line-clamp-2 text-body-sm italic text-deep-navy/65">“{selectedReviews[0].text}”</p>
              </div>
            ) : selected.kind === "pacote" ? (
              <p className="mt-3 rounded-xl bg-coastal-mist px-3 py-2 text-label-sm text-deep-navy/70">
                Sem avaliações ainda — nenhuma nota foi atribuída.
              </p>
            ) : null}

            <div className="mt-3 flex items-center gap-2 rounded-xl bg-coastal-mist px-3 py-2 text-body-sm text-deep-navy/70">
              <Clock className="h-4 w-4 text-guaiamu-blue" />
              Confirme horário, maré e acesso com o autor antes de ir.
            </div>

            <div className="mt-3 flex gap-2">
              <Button
                fullWidth
                onClick={() => showToast("Rota ilustrativa traçada neste mapa. Confirme o acesso com o autor.")}
                className="!px-3"
              >
                <MapPin className="h-4 w-4" /> Como chegar
              </Button>
              <Button variant="soft" onClick={() => selected && addToTrip(selected.id)} aria-label="Adicionar ao roteiro">
                <Plus className="h-4 w-4" />
              </Button>
              <Button
                variant="soft"
                onClick={() => selected && toggleSave(selected.id)}
                aria-label="Salvar nos favoritos"
                className={saved ? "!text-coral-ink" : undefined}
              >
                <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
              </Button>
              {selectedTarget ? (
                <Button variant="soft" onClick={() => openReview(selected)} aria-label="Avaliar">
                  <Star className="h-4 w-4" />
                </Button>
              ) : null}
            </div>

            {selected.href ? (
              <Link href={selected.href} className="guaiamu-primary mt-3 w-full">
                {selected.kind === "post"
                  ? selected.local ? "Ler história salva neste navegador" : "Ler história completa"
                  : selected.kind === "pacote" ? "Ver pacote" : "Ver perfil completo"}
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
          onClose={() => {
            setReviewOpen(false);
            setReviewTarget(null);
          }}
          targetId={reviewTarget.id}
          targetType={reviewTarget.type}
          targetName={reviewTarget.name}
        />
      ) : null}
    </div>
  );
}
