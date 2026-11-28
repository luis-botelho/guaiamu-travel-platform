"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, Clock, MapPin, Navigation, Plus, Star } from "lucide-react";
import { useApp } from "@/app/providers";
import { EXPERIENCES, PLACES } from "@/lib/data";
import { InteractiveMap, type MapItem } from "@/components/map/InteractiveMap";
import { SearchBar } from "@/components/search/SearchBar";
import { FilterSheet } from "@/components/filters/FilterSheet";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const CHIPS = [
  { id: "todos", label: "Todos" },
  { id: "praias", label: "Praias" },
  { id: "lanchas", label: "Passeios de Barco" },
  { id: "gastronomia", label: "Restaurantes" },
  { id: "pousadas", label: "Pousadas" },
  { id: "trilhas", label: "Trilhas" },
  { id: "embarque", label: "Embarque" },
] as const;

type ChipId = (typeof CHIPS)[number]["id"];

const ALL_ITEMS: MapItem[] = [
  ...EXPERIENCES.map((experience) => ({
    id: experience.id,
    title: experience.title,
    subtitle: experience.location,
    price: experience.price,
    coordinates: experience.coordinates,
    image: experience.image,
    kind: "experiencia" as const,
  })),
  ...PLACES.map((place) => ({
    id: place.id,
    title: place.name,
    subtitle: place.subtitle,
    coordinates: place.coordinates,
    image: place.image,
    kind: "lugar" as const,
  })),
];

export default function MapPage() {
  const { addToTrip, isSaved, toggleSave, showToast } = useApp();
  const [chip, setChip] = React.useState<ChipId>("todos");
  const [selectedId, setSelectedId] = React.useState<string | null>("lagoa-azul");
  const [filtersOpen, setFiltersOpen] = React.useState(false);

  const items = React.useMemo(() => {
    if (chip === "todos") return ALL_ITEMS;
    if (chip === "embarque") return ALL_ITEMS.filter((item) => item.kind === "experiencia");
    const categoryMap: Partial<Record<ChipId, string>> = {
      praias: "praias",
      lanchas: "lanchas",
      gastronomia: "gastronomia",
      pousadas: "pousadas",
      trilhas: "trilhas",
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
  const selectedExperience = EXPERIENCES.find((experience) => experience.id === selectedId);
  const saved = selected ? isSaved(selected.id) : false;

  return (
    <div className="relative">
      <div className="space-y-3 bg-white/95 px-4 py-3 backdrop-blur-md">
        <SearchBar placeholder="Buscar praias, ilhas, píeres ou rotas..." onFilters={() => setFiltersOpen(true)} />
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
        <InteractiveMap items={items} selectedId={selectedId} onSelect={setSelectedId} />
        <div className="pointer-events-none absolute left-3 top-3 z-20 flex max-w-[16rem] items-start gap-2 rounded-2xl bg-white/95 p-2.5 shadow-card ring-1 ring-deep-navy/5 backdrop-blur-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/11-mascote-guaiamu-navegador-com-quepe-de-capitao.jpg" alt="Guaiamu Navegador" className="h-10 w-10 shrink-0 rounded-full object-cover" />
          <div>
            <p className="font-display text-label-sm font-bold text-guaiamu-blue">Guaiamu Navegador</p>
            <p className="mt-0.5 text-label-sm leading-snug text-deep-navy/65">
              Toque nos pontos para ver lanchas, praias secretas e o melhor horário de maré.
            </p>
          </div>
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
                <Badge tone="glass">
                  <Star className="h-3 w-3 fill-coral text-coral" />
                  4.9 (830)
                </Badge>
                {selected.price ? <Badge tone="glass">R$ {selected.price.toFixed(0).replace(".", ",")}</Badge> : null}
              </div>
              <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-1 font-display text-label-sm font-bold text-deep-navy backdrop-blur-md">
                18 fotos
              </span>
            </div>
            <p className="font-display text-label-sm font-bold uppercase tracking-wide text-guaiamu-blue">
              {selectedExperience ? "Passeio náutico" : "Ponto Natural · Snorkel"}
            </p>
            <p className="mt-1 text-body-sm leading-relaxed text-deep-navy/70">
              {selectedExperience
                ? selectedExperience.kicker + ". Saída garantida com guia cadasturado e equipamentos homologados."
                : "Piscina natural de águas cristalinas com sargentinhos e estrelas do mar. Parada obrigatória de lanchas."}
            </p>
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-coastal-mist px-3 py-2 text-body-sm text-deep-navy/70">
              <Clock className="h-4 w-4 text-guaiamu-blue" />
              Melhor horário: 10h às 13h
            </div>
            <div className="mt-3 flex gap-2">
              <Button fullWidth onClick={() => showToast("Rota traçada até o ponto no mapa.")} className="!px-3">
                <MapPin className="h-4 w-4" />
                Como chegar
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
            </div>
            <Link
              href={selectedExperience ? `/experience/${selectedExperience.id}` : `/search?q=${encodeURIComponent(selected.title)}`}
              className="guaiamu-primary mt-3 w-full"
            >
              Ver detalhes do local
              <ArrowRight className="h-4 w-4" />
            </Link>
          </>
        ) : null}
      </BottomSheet>
    </div>
  );
}
