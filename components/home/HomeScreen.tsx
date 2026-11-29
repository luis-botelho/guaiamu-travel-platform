"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Info, MapPin, Navigation, Ship, Waves } from "lucide-react";
import { useApp } from "@/app/providers";
import { EXPERIENCES, GUIDES, IMG, PLACES, POSTS, TRANSPORT_ROUTES, filterExperiences } from "@/lib/data";
import type { Category } from "@/lib/types";
import { SearchBar } from "@/components/search/SearchBar";
import { CategoryChips } from "@/components/experience/CategoryChips";
import { ExperienceCard } from "@/components/experience/ExperienceCard";
import { GuideCard } from "@/components/guide/GuideCard";
import { PlaceCard } from "@/components/place/PlaceCard";
import { MascotTip } from "@/components/ui/MascotTip";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";

type DecisionItemProps = {
  icon: React.ElementType;
  label: string;
  value: string;
  detail: string;
  illustrative?: boolean;
};

function DecisionItem({ icon: Icon, label, value, detail, illustrative }: DecisionItemProps) {
  return (
    <div className="min-w-0 rounded-2xl bg-white/10 p-2 ring-1 ring-white/15 backdrop-blur-md md:p-3">
      <span className="flex items-center gap-1 font-display text-[10px] font-bold uppercase tracking-wide text-ocean-blue">
        <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span className="truncate">{label}</span>
      </span>
      <p className="mt-1 truncate font-display text-label-md font-bold leading-tight text-white md:text-label-lg">{value}</p>
      <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-white/65">{detail}</p>
      {illustrative ? (
        <span className="mt-1 inline-flex rounded-full bg-coral/20 px-1.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wide text-white">
          Ilustrativo
        </span>
      ) : null}
    </div>
  );
}

export function HomeScreen() {
  const { filters } = useApp();
  const [category, setCategory] = React.useState<Category | null>(null);
  const experiences = React.useMemo(() => {
    const list = category ? filterExperiences(filters, category) : EXPERIENCES;
    return list.slice(0, 2);
  }, [category, filters]);

  const nextDeparture = EXPERIENCES[0];
  const crossing = TRANSPORT_ROUTES[0];
  const firstStory = POSTS[0];

  return (
    <div className="pb-4">
      <section className="px-4 pt-4" aria-labelledby="decisao-do-viajante">
        <div className="relative overflow-hidden rounded-card bg-deep-navy shadow-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={IMG.hero}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-navy/90 via-deep-navy/80 to-deep-navy" />
          <div className="relative p-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <span className="guaiamu-kicker !text-ocean-blue">Caderno de bordo · Baía da Ilha Grande</span>
              <span
                role="note"
                aria-label="Demonstração: horários, preços e condições ilustrativos; nenhuma reserva é enviada a um servidor"
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-warm-sand px-2 py-0.5 font-display text-label-sm font-bold uppercase tracking-wide text-coral-ink ring-1 ring-coral/25"
              >
                <Info className="h-3 w-3 shrink-0" aria-hidden="true" />
                Demonstração
              </span>
            </div>
            <h1 id="decisao-do-viajante" className="mt-1 font-display text-headline-md font-extrabold leading-tight text-white text-balance md:text-headline-hero">
              Três respostas antes do cais.
            </h1>
            <p className="mt-2 max-w-2xl text-body-sm leading-snug text-white/65 md:text-body-md">
              Saída, travessia e maré: o essencial para decidir por onde começar. Depois, o mapa ou os relatos da comunidade.
            </p>

            <div className="mt-4 grid grid-cols-3 gap-1.5 md:gap-2">
              <DecisionItem
                icon={Navigation}
                label="Saída · exemplo"
                value={nextDeparture.itinerary[0].time}
                detail={`Santa Luzia · ${nextDeparture.duration}`}
              />
              <DecisionItem
                icon={Ship}
                label="Travessia"
                value={crossing.duration}
                detail="Conceição → Vila do Abraão"
              />
              <DecisionItem
                icon={Waves}
                label="Mar & maré"
                value="26°C"
                detail="Mar calmo · ilustrativo"
                illustrative
              />
            </div>

            <p className="mt-3 flex items-start gap-1.5 text-label-sm leading-snug text-white/65">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ocean-blue" aria-hidden="true" />
              Horários e condições ilustrativos nesta demonstração. Confira a maré e o embarque com o guia antes de navegar.
            </p>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Link href="/map" className="guaiamu-primary w-full sm:w-auto">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Abrir o mapa da baía
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/community" className="guaiamu-secondary w-full sm:w-auto">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Ler o caderno da comunidade
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-3 px-4 pb-3 pt-5">
        <SearchBar />
        <CategoryChips
          value={category}
          onChange={(next) => setCategory(next === "todos" ? null : next)}
        />
      </div>

      <section className="px-4 pb-7">
        <SectionHeader
          kicker="Cadernos de bordo"
          title="Roteiros anotados pela comunidade"
          actionLabel="Ver todos"
          actionHref="/search"
        />
        <div className="mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {experiences.length > 0 ? (
            experiences.map((experience) => <ExperienceCard key={experience.id} experience={experience} />)
          ) : (
            <div className="rounded-card border border-dashed border-coastal-line p-6 text-center">
              <p className="font-display text-label-lg font-bold text-deep-navy">Nenhum roteiro com esse recorte ainda.</p>
              <Link href="/search" className="mt-2 inline-flex items-center gap-1 font-display text-label-md font-bold text-guaiamu-blue">
                Folhear todos os roteiros <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <div className="px-4 pb-6">
        <MascotTip
          title="Antes de sair"
          text="“Condições ilustrativas. Confirme a maré com o guia.”"
          actionLabel="Ler o caderno"
          actionHref="/community"
          pose="navigator"
        />
      </div>

      <section className="mb-6 bg-coastal-mist py-5">
        <div className="px-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <span className="flex items-center gap-1 guaiamu-kicker">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                Pontos do caderno
              </span>
              <h2 className="font-display text-headline-md font-bold text-deep-navy">Enseadas que voltam nos relatos</h2>
            </div>
            <Badge tone="ocean" className="bg-white">
              6 pontos · ilustrativos
            </Badge>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
            {PLACES.slice(0, 6).map((place) => (
              <PlaceCard key={place.id} place={place} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-7">
        <SectionHeader
          kicker="Vozes da baía"
          title="Quem conhece a maré por nome"
          actionLabel="Conhecer"
          actionHref="/community"
        />
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {GUIDES.filter((guide) => ["capitao-thiago", "mariana-biologa"].includes(guide.id)).map((guide) => (
            <GuideCard key={guide.id} guide={guide} />
          ))}
        </div>
      </section>

      <section className="px-4 pb-7">
        <SectionHeader
          kicker="No mapa, com história"
          title="Paradas que voltam nos relatos"
          actionLabel="Ver mapa"
          actionHref="/map"
        />
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
          {PLACES.filter((place) => ["lopes-mendes", "aventureiro"].includes(place.id)).map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </section>

      <section className="px-4 pb-4">
        <Link href="/community" className="group block overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5">
          <div className="relative h-36">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={firstStory.cover}
              alt={firstStory.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 font-display text-label-sm font-bold text-deep-navy backdrop-blur-md">
              <BookOpen className="h-3 w-3 text-guaiamu-blue" aria-hidden="true" />
              História da comunidade
            </span>
          </div>
          <div className="p-4">
            <h3 className="font-display text-headline-sm font-bold text-deep-navy">{firstStory.title}</h3>
            <p className="mt-1 text-body-sm text-deep-navy/65">{firstStory.excerpt}</p>
            <span className="mt-2 block text-label-sm text-deep-navy/65">
              Por {firstStory.authorName} · {firstStory.placeName}
            </span>
            <span className="mt-3 inline-flex items-center gap-1 font-display text-label-md font-bold text-guaiamu-blue">
              Abrir o caderno da comunidade <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </Link>
        <div className="mt-4 flex items-center justify-center gap-1.5 text-label-sm text-deep-navy/65">
          <BookOpen className="h-3 w-3" aria-hidden="true" />
          Caderno vivo da Baía da Ilha Grande
        </div>
      </section>
    </div>
  );
}
