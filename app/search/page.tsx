"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Anchor,
  ArrowRight,
  BadgeCheck,
  Check,
  Compass,
  Filter,
  Info,
  List,
  Map as MapIcon,
  MapPin,
  Ship,
  Star,
  Waves,
} from "lucide-react";
import {
  GUIDES,
  IMG,
  PLACES,
  SEARCH_SUGGESTIONS,
  TRANSPORT_ROUTES,
  filterExperiences,
} from "@/lib/data";
import { useApp } from "@/app/providers";
import { CategoryChips } from "@/components/experience/CategoryChips";
import { ExperienceCard } from "@/components/experience/ExperienceCard";
import { GuideCard } from "@/components/guide/GuideCard";
import { PlaceCard } from "@/components/place/PlaceCard";
import { FilterSheet } from "@/components/filters/FilterSheet";
import { InteractiveMap } from "@/components/map/InteractiveMap";
import type { MapItem } from "@/components/map/InteractiveMap";
import { Badge } from "@/components/ui/Badge";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { SearchBar } from "@/components/search/SearchBar";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";
import type { Category, Experience, Guide, Place } from "@/lib/types";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .replace(/[-_]+/g, " ");
}

function matchesQuery(term: string, values: Array<string | undefined>) {
  if (!term) return true;
  const haystack = values.filter(Boolean).map((value) => normalize(value as string)).join(" ");
  if (haystack.includes(term)) return true;
  const words = term.split(/\s+/).filter(Boolean);
  return words.length > 0 && words.every((word) => haystack.includes(word));
}

function SearchView() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const term = normalize(query.trim());
  const { filters, setFilters, resetFilters, showToast } = useApp();

  const [category, setCategory] = React.useState<Category | "todos" | null>("todos");
  const [view, setView] = React.useState<"lista" | "mapa">("lista");
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [minRating, setMinRating] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  const activeCategory = category === "todos" ? null : category;

  const guideName = React.useCallback(
    (experience: Experience) => GUIDES.find((guide) => guide.id === experience.guideId)?.name ?? "",
    [],
  );

  const experiences = React.useMemo(() => {
    const base = filterExperiences(filters, activeCategory);
    return base.filter((experience) => {
      if (minRating && experience.rating < 4.8) return false;
      return matchesQuery(term, [
        experience.title,
        experience.kicker,
        experience.location,
        experience.departure,
        experience.category,
        experience.vessel.name,
        experience.vessel.engine,
        experience.vessel.amenities.join(" "),
        guideName(experience),
      ]);
    });
  }, [filters, activeCategory, minRating, term, guideName]);

  const places = React.useMemo(
    () =>
      PLACES.filter((place: Place, index) => {
        const categoryOk = !activeCategory || place.category === activeCategory;
        if (term) return categoryOk && matchesQuery(term, [place.name, place.subtitle, place.id, place.category, place.distance]);
        return categoryOk && (activeCategory !== null || index < 3);
      }),
    [activeCategory, term],
  );

  const guides = React.useMemo(() => {
    const filtered = GUIDES.filter((guide: Guide) => {
      if (term) return matchesQuery(term, [guide.name, guide.shortName, guide.role, guide.specialty, guide.id, guide.location]);
      return activeCategory === null;
    });
    return filtered.slice(0, term ? 4 : 2);
  }, [activeCategory, term]);

  const showTransport = React.useMemo(
    () => /chegar|travessia|barca|flexboat|jacarei|mangaratiba|abran|angra/.test(term),
    [term],
  );

  const mapItems = React.useMemo<MapItem[]>(
    () => [
      ...experiences.map((experience) => ({
        id: experience.id,
        title: experience.title,
        subtitle: experience.location,
        price: experience.price,
        coordinates: experience.coordinates,
        image: experience.image,
        kind: "experiencia" as const,
      })),
      ...places.map((place) => ({
        id: place.id,
        title: place.name,
        subtitle: place.subtitle,
        coordinates: place.coordinates,
        image: place.image,
        kind: "lugar" as const,
      })),
    ],
    [experiences, places],
  );

  const selectedItem = mapItems.find((item) => item.id === selectedId) ?? null;
  const hasResults = experiences.length + places.length + guides.length > 0 || showTransport;

  const activeFilterCount =
    (filters.maxPrice <= 250 ? 1 : 0) +
    (filters.engine !== "qualquer" ? 1 : 0) +
    (filters.departure !== "qualquer" ? 1 : 0) +
    filters.amenities.length +
    (minRating ? 1 : 0);

  const clearAll = () => {
    resetFilters();
    setMinRating(false);
    setCategory("todos");
    setSelectedId(null);
    showToast("Todos os filtros foram limpos.");
  };

  const quickFilters = [
    {
      id: "price",
      label: "Até R$ 250",
      active: filters.maxPrice <= 250,
      toggle: () => setFilters((current) => ({ ...current, maxPrice: current.maxPrice <= 250 ? 300 : 250 })),
    },
    {
      id: "snorkel",
      label: "Snorkel incluso",
      active: filters.amenities.includes("Snorkel incluso"),
      toggle: () =>
        setFilters((current) => ({
          ...current,
          amenities: current.amenities.includes("Snorkel incluso")
            ? current.amenities.filter((item) => item !== "Snorkel incluso")
            : [...current.amenities, "Snorkel incluso"],
        })),
    },
    {
      id: "engine",
      label: "Bi-motor",
      active: filters.engine === "bi-motor",
      toggle: () => setFilters((current) => ({ ...current, engine: current.engine === "bi-motor" ? "qualquer" : "bi-motor" })),
    },
    {
      id: "departure",
      label: "Cais de Santa Luzia",
      active: filters.departure === "Santa Luzia",
      toggle: () =>
        setFilters((current) => ({
          ...current,
          departure: current.departure === "Santa Luzia" ? "qualquer" : "Santa Luzia",
        })),
    },
    {
      id: "rating",
      label: "★ 4.8+",
      active: minRating,
      toggle: () => setMinRating((current) => !current),
    },
  ];

  return (
    <div className="pb-8">
      <div className="space-y-3 px-4 pt-4">
        <div>
          <span className="guaiamu-kicker">Costa Verde · Ilha Grande</span>
          <h1 className="mt-0.5 font-display text-headline-md font-extrabold text-deep-navy">Busca avançada</h1>
        </div>

        <div className="flex items-center gap-2">
          <SearchBar key={query} initialValue={query} showFilters={false} className="min-w-0 flex-1" />
          <button
            aria-label="Abrir filtros náuticos"
            onClick={() => setSheetOpen(true)}
            className={cn(
              "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition active:scale-95",
              activeFilterCount > 0 ? "bg-guaiamu-blue text-white shadow-float" : "bg-primary-soft text-guaiamu-blue",
            )}
          >
            <Filter className="h-[19px] w-[19px]" />
            {activeFilterCount > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-coral font-display text-[10px] font-bold text-white">
                {activeFilterCount}
              </span>
            ) : null}
          </button>
        </div>

        {/* Alternância Lista / Mapa */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 rounded-full bg-surface-container-low p-1">
            <button
              onClick={() => setView("lista")}
              aria-pressed={view === "lista"}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-label-md font-bold transition",
                view === "lista" ? "bg-guaiamu-blue text-white shadow-sm" : "text-deep-navy/60",
              )}
            >
              <List className="h-4 w-4" />
              Lista
            </button>
            <button
              onClick={() => setView("mapa")}
              aria-pressed={view === "mapa"}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-label-md font-bold transition",
                view === "mapa" ? "bg-guaiamu-blue text-white shadow-sm" : "text-deep-navy/60",
              )}
            >
              <MapIcon className="h-4 w-4" />
              Mapa
            </button>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-secondary-container px-2.5 py-1 font-display text-label-sm font-bold text-on-secondary-container">
            <Waves className="h-3.5 w-3.5" />
            Mar calmo · 0.4m
          </span>
        </div>
      </div>

      <div className="mt-4">
        <CategoryChips value={category} onChange={(value) => setCategory(value ?? "todos")} includeAll />
      </div>

      {/* Filtros náuticos rápidos */}
      <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1">
        {quickFilters.map((filter) => (
          <button
            key={filter.id}
            onClick={filter.toggle}
            aria-pressed={filter.active}
            className={cn(
              "guaiamu-chip border text-label-sm",
              filter.active
                ? "border-mangrove-green bg-secondary-container text-on-secondary-container"
                : "border-coastal-line bg-white text-deep-navy/65",
            )}
          >
            {filter.active ? <Check className="h-3 w-3" /> : null}
            {filter.label}
          </button>
        ))}
        {activeFilterCount > 0 ? (
          <button onClick={clearAll} className="guaiamu-chip border border-coral/40 text-label-sm text-coral">
            Limpar
          </button>
        ) : null}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 px-4">
        <p className="font-display text-label-md text-deep-navy/60">
          {query ? (
            <>
              Resultados para <strong className="text-deep-navy">“{query}”</strong>
            </>
          ) : (
            "Explore as melhores opções do litoral"
          )}
        </p>
        <button
          onClick={() => showToast("Resultados ordenados por relevância Guaiamu.")}
          className="font-display text-label-md font-bold text-guaiamu-blue hover:underline"
        >
          Relevância
        </button>
      </div>

      {!hasResults ? (
        <section className="mx-4 mt-5 flex flex-col items-center rounded-card bg-white px-6 py-10 text-center shadow-card ring-1 ring-deep-navy/5">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.mascotRelaxing} alt="Guaiamu descansando" className="h-full w-full rounded-full object-cover" />
          </span>
          <Compass className="mt-3 h-7 w-7 text-coral" />
          <h2 className="mt-2 font-display text-headline-sm font-extrabold text-deep-navy">Eita, não encontramos esse lugar.</h2>
          <p className="mt-1 max-w-xs text-body-sm leading-relaxed text-deep-navy/60">
            Tente ajustar os filtros náuticos ou explore outras enseadas próximas no mapa.
          </p>
          <div className="mt-5 flex w-full flex-col gap-2">
            <Link href="/map" className="guaiamu-primary w-full">
              <MapIcon className="h-4 w-4" />
              Explorar o mapa
            </Link>
            <button onClick={clearAll} className="guaiamu-secondary w-full">
              <Filter className="h-4 w-4" />
              Limpar todos os filtros
            </button>
          </div>
        </section>
      ) : view === "lista" ? (
        <div className="mt-5 space-y-6 px-4">
          {experiences.length > 0 ? (
            <section>
              <SectionHeader
                kicker="Experiências verificadas"
                title={`${experiences.length} passeios encontrados`}
                actionLabel="Ver mapa"
                onAction={() => setView("mapa")}
              />
              <div className="mt-3 space-y-3">
                {experiences.map((experience) => (
                  <ExperienceCard key={experience.id} experience={experience} />
                ))}
              </div>
            </section>
          ) : null}

          {showTransport ? (
            <section>
              <SectionHeader kicker="Travessias" title="Como chegar à Ilha Grande" />
              <Link
                href="/transport"
                className="mt-3 flex items-center gap-3 rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
                  <Ship className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-label-lg font-bold text-deep-navy">3 travessias oficiais</span>
                  <span className="block truncate text-body-sm text-deep-navy/60">
                    Conceição, Angra e Mangaratiba · de 15 min a 2h
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-guaiamu-blue" />
              </Link>
            </section>
          ) : null}

          {guides.length > 0 ? (
            <section>
              <SectionHeader kicker="Quem conhece cada enseada" title="Guias locais" />
              <div className="mt-3 space-y-2">
                {guides.map((guide) => (
                  <GuideCard key={guide.id} guide={guide} />
                ))}
              </div>
            </section>
          ) : null}

          {places.length > 0 ? (
            <section>
              <SectionHeader kicker="Mesmo destino, outros modos de explorar" title="Lugares" />
              <div className="mt-3 grid grid-cols-2 gap-2">
                {places.map((place) => (
                  <PlaceCard key={place.id} place={place} compact />
                ))}
              </div>
            </section>
          ) : null}

          {!term && !activeCategory ? (
            <section className="rounded-card bg-warm-sand p-4">
              <h2 className="flex items-center gap-1.5 font-display text-headline-sm font-bold text-deep-navy">
                <BadgeCheck className="h-[18px] w-[18px] text-coral" />
                Buscas populares
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {SEARCH_SUGGESTIONS.slice(0, 5).map((suggestion) => (
                  <Link
                    key={suggestion.id}
                    href={`/search?q=${encodeURIComponent(suggestion.label)}`}
                    className="guaiamu-chip border border-coral/25 bg-white text-label-sm text-deep-navy/70"
                  >
                    {suggestion.label}
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      ) : (
        <div className="mt-4 px-4">
          <div className="h-[58vh] min-h-[380px] overflow-hidden rounded-card shadow-card ring-1 ring-deep-navy/5">
            <InteractiveMap items={mapItems} selectedId={selectedId} onSelect={setSelectedId} />
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <p className="font-display text-label-md text-deep-navy/60">
              {mapItems.length} resultados no mapa · toque para explorar
            </p>
            <Link href="/map" className="font-display text-label-md font-bold text-guaiamu-blue hover:underline">
              Abrir mapa
            </Link>
          </div>

          <div className="no-scrollbar -mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-2">
            {mapItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 font-display text-label-md font-bold shadow-sm transition",
                  selectedId === item.id
                    ? "border-guaiamu-blue bg-guaiamu-blue text-white"
                    : "border-coastal-line bg-white text-deep-navy/70",
                )}
              >
                {item.price ? <Star className="h-3.5 w-3.5 fill-coral text-coral" /> : <MapPin className="h-3.5 w-3.5 text-guaiamu-blue" />}
                <span className="max-w-[150px] truncate">{item.title}</span>
                {item.price ? <span>R$ {item.price}</span> : null}
              </button>
            ))}
          </div>
        </div>
      )}

      <BottomSheet
        open={Boolean(selectedItem) && view === "mapa"}
        onClose={() => setSelectedId(null)}
        title={selectedItem?.title ?? ""}
        subtitle={selectedItem?.subtitle}
        footer={
          selectedItem ? (
            selectedItem.kind === "experiencia" ? (
              <Link href={`/experience/${selectedItem.id}`} className="guaiamu-primary w-full">
                Ver experiência
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <Link href={`/map?place=${selectedItem.id}`} className="guaiamu-primary w-full">
                Ver no mapa
                <ArrowRight className="h-4 w-4" />
              </Link>
            )
          ) : null
        }
      >
        {selectedItem ? (
          <div>
            <div className="flex items-center gap-3 rounded-xl bg-coastal-mist p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selectedItem.image} alt={selectedItem.title} className="h-16 w-16 shrink-0 rounded-lg object-cover" />
              <div className="min-w-0">
                <Badge tone={selectedItem.kind === "experiencia" ? "blue" : "green"}>
                  {selectedItem.kind === "experiencia" ? "Experiência" : "Lugar"}
                </Badge>
                <p className="mt-1.5 font-display text-label-lg font-bold text-deep-navy">
                  {selectedItem.price ? `R$ ${selectedItem.price} / pessoa` : selectedItem.subtitle}
                </p>
              </div>
            </div>
            <p className="mt-3 flex items-start gap-1.5 text-body-sm leading-relaxed text-deep-navy/65">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-guaiamu-blue" />
              Selecione outro marcador ou chip para continuar explorando a Baía da Ilha Grande.
            </p>
          </div>
        ) : null}
      </BottomSheet>

      <FilterSheet open={sheetOpen} onClose={() => setSheetOpen(false)} />

      {!hasResults && term ? (
        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-label-sm text-deep-navy/45">
          <Anchor className="h-3.5 w-3.5" />
          {TRANSPORT_ROUTES.length} portos de embarque podem ser o seu próximo destino.
        </p>
      ) : null}
    </div>
  );
}

export default function SearchPage() {
  return (
    <React.Suspense
      fallback={
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-2 text-deep-navy/60">
          <Compass className="h-8 w-8 animate-pulse text-guaiamu-blue" />
          <p className="font-display text-label-md">Preparando sua busca...</p>
        </div>
      }
    >
      <SearchView />
    </React.Suspense>
  );
}
