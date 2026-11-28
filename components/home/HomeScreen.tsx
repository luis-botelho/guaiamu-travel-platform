"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Camera, MapPin, Navigation, Star } from "lucide-react";
import { useApp } from "@/app/providers";
import { EXPERIENCES, GUIDES, PLACES, IMG, filterExperiences } from "@/lib/data";
import type { Category } from "@/lib/types";
import { SearchBar } from "@/components/search/SearchBar";
import { CategoryChips } from "@/components/experience/CategoryChips";
import { ExperienceCard } from "@/components/experience/ExperienceCard";
import { GuideCard } from "@/components/guide/GuideCard";
import { PlaceCard } from "@/components/place/PlaceCard";
import { MascotTip } from "@/components/ui/MascotTip";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";

export function HomeScreen() {
  const { filters } = useApp();
  const [category, setCategory] = React.useState<Category | null>(null);
  const experiences = React.useMemo(() => {
    const list = category ? filterExperiences(filters, category) : EXPERIENCES;
    return list.slice(0, 2);
  }, [category, filters]);

  return (
    <div className="pb-4">
      <div className="space-y-3 px-4 pb-3 pt-4">
        <SearchBar />
        <CategoryChips
          value={category}
          onChange={(next) => setCategory(next === "todos" ? null : next)}
        />
      </div>

      <section className="px-4 pb-5">
        <div className="relative h-56 overflow-hidden rounded-card shadow-card md:h-80">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG.hero} alt="Arquipélago da Costa Verde em Angra dos Reis" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/35 to-transparent" />
          <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 font-display text-label-sm font-bold text-deep-navy backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-mangrove-green" />
            365 ilhas para viver
          </div>
          <div className="absolute inset-x-4 bottom-4">
            <span className="guaiamu-kicker !text-ocean-blue">Costa Verde · Angra dos Reis</span>
            <h1 className="mt-1 font-display text-headline-hero font-extrabold leading-tight text-white text-balance">
              Descubra Angra dos Reis & Ilha Grande
            </h1>
            <p className="mt-2 max-w-[19rem] text-body-sm leading-snug text-white/85">
              Encontre lugares e experiências autênticas guiadas por quem vive este paraíso de águas esmeralda.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <Link href="/map" className="guaiamu-primary !h-10 !px-4 !text-label-md">
                Explorar Angra
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-2 font-display text-label-sm font-semibold text-white backdrop-blur-md">
                <Navigation className="h-3.5 w-3.5 text-ocean-blue" />
                Mar calmo 26°C
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="px-4 pb-6">
        <MascotTip />
      </div>

      <section className="px-4 pb-7">
        <SectionHeader kicker="Costa Secreta" title="Experiências imperdíveis" actionLabel="Ver todas" actionHref="/search" />
        <div className="mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {experiences.length > 0 ? (
            experiences.map((experience) => <ExperienceCard key={experience.id} experience={experience} />)
          ) : (
            <div className="rounded-card border border-dashed border-coastal-line p-6 text-center">
              <p className="font-display text-label-lg font-bold text-deep-navy">Nenhum passeio nessa categoria ainda.</p>
              <Link href="/search" className="mt-2 inline-flex items-center gap-1 font-display text-label-md font-bold text-guaiamu-blue">
                Ver todas as experiências <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="mb-6 bg-coastal-mist py-5">
        <div className="px-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <span className="flex items-center gap-1 guaiamu-kicker">
                <MapPin className="h-3 w-3" />
                Navegue pelas enseadas
              </span>
              <h2 className="font-display text-headline-md font-bold text-deep-navy">Descubra por perto</h2>
            </div>
            <Badge tone="ocean" className="bg-white">
              GPS Ativo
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
        <SectionHeader kicker="Pessoas da terra" title="Guias Locais Recomendados" actionLabel="Conhecer" actionHref="/guide/capitao-renan" />
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {GUIDES.filter((guide) => ["capitao-thiago", "mariana-biologa"].includes(guide.id)).map((guide) => (
            <GuideCard key={guide.id} guide={guide} />
          ))}
        </div>
      </section>

      <section className="px-4 pb-7">
        <SectionHeader kicker="Tesouros preservados" title="Lugares para salvar" actionLabel="Ver mapa" actionHref="/map" />
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
          {PLACES.filter((place) => ["lopes-mendes", "aventureiro"].includes(place.id)).map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </section>

      <section className="px-4 pb-4">
        <Link href="/feed" className="group block overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5">
          <div className="relative h-36">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.turtle} alt="Tartaruga marinha em águas de Ilha Grande" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 font-display text-label-sm font-bold text-deep-navy backdrop-blur-md">
              <BookOpen className="h-3 w-3 text-guaiamu-blue" />
              Histórias da Costa Verde
            </span>
          </div>
          <div className="p-4">
            <h3 className="font-display text-headline-sm font-bold text-deep-navy">Os melhores pontos para nadar com tartarugas marinhas</h3>
            <p className="mt-1 text-body-sm text-deep-navy/60">Um roteiro pelas enseadas protegidas onde os guaiamus e quelônios encontram refúgio natural.</p>
            <span className="mt-3 inline-flex items-center gap-1 font-display text-label-md font-bold text-guaiamu-blue">
              Ler artigo completo <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>
        <div className="mt-4 flex items-center justify-center gap-1.5 text-label-sm text-deep-navy/40">
          <Camera className="h-3 w-3" />
          <Star className="h-3 w-3 fill-coral text-coral" />
          Feito para quem ama a Baía da Ilha Grande
        </div>
      </section>
    </div>
  );
}
