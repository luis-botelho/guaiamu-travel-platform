"use client";

import * as React from "react";
import Link from "next/link";
import {
  Anchor,
  ArrowRight,
  Bookmark,
  CalendarDays,
  Check,
  ChevronRight,
  CircleCheck,
  Clock3,
  Coffee,
  Compass,
  MapPin,
  Moon,
  Navigation,
  Route,
  Sailboat,
  Sun,
  Thermometer,
  Users,
  Utensils,
  Waves,
  Wind,
} from "lucide-react";
import { IMG, ITINERARY, PLACES } from "@/lib/data";
import { useApp } from "@/app/providers";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import type { ItineraryEntry } from "@/lib/types";

const ICONS: Record<ItineraryEntry["icon"], React.ElementType> = {
  coffee: Coffee,
  boat: Sailboat,
  anchor: Anchor,
  utensils: Utensils,
  sun: Sun,
  moon: Moon,
};

const DAYS = [
  { id: 1 as const, weekday: "Sex", date: "14 Nov", status: "Concluído" },
  { id: 2 as const, weekday: "Sáb", date: "15 Nov", status: "Hoje · 5 paradas" },
  { id: 3 as const, weekday: "Dom", date: "16 Nov", status: "Planejado" },
];

const SAVED_PLACES = [
  { id: "lopes-mendes", name: "Lopes Mendes", detail: "Trilha T10 ou taxi-boat · Ilha Grande", image: IMG.lopesMendes },
  { id: "saco-do-ceu", name: "Saco do Céu", detail: "Santuário ecológico & gastronomia marinha", image: IMG.sacoDoCeu },
  { id: "aventureiro", name: "Aventureiro", detail: "Coqueiro torto & mar oceânico", image: IMG.aventureiro },
  { id: "ilhas-botinas", name: "Ilhas Botinas", detail: "Cartão-postal · Snorkel de passagem", image: IMG.botinas },
] as const;

const NEXT_STOP = ITINERARY.find((entry) => entry.id === "it-2") ?? ITINERARY[1];

export default function ItineraryPage() {
  const { saved, trip, addToTrip, showToast } = useApp();
  const [day, setDay] = React.useState<1 | 2 | 3>(2);
  const [savedOpen, setSavedOpen] = React.useState(true);
  const [alarmOn, setAlarmOn] = React.useState(true);

  const entries = ITINERARY.filter((entry) => entry.day === day);

  return (
    <div className="space-y-5 px-4 pb-8 pt-4">
      {/* Visão geral do roteiro */}
      <section className="relative overflow-hidden rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
        <span className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-ocean-blue/20 blur-2xl" />
        <div className="relative flex items-start justify-between gap-2">
          <Badge tone="green" icon={<Sailboat className="h-3.5 w-3.5" />}>
            Roteiro Náutico Ativo
          </Badge>
          <div className="flex items-center gap-1.5">
            <button
              aria-label="Compartilhar roteiro"
              onClick={() => showToast("Link do roteiro copiado. Bora chamar a tripulação!")}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-container text-guaiamu-blue transition active:scale-95"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              aria-label="Opções do roteiro"
              onClick={() => showToast("Roteiro salvo no seu Guaiamu.")}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-coastal-mist text-deep-navy/60 transition active:scale-95"
            >
              <Compass className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative mt-3">
          <h1 className="font-display text-headline-lg font-extrabold tracking-tight text-deep-navy">Meu Roteiro</h1>
          <p className="mt-0.5 font-display text-body-sm font-semibold text-guaiamu-blue">
            Angra dos Reis &amp; Ilha Grande · 3 dias de sol
          </p>
        </div>

        <div className="relative mt-3 flex items-center justify-between text-body-sm text-deep-navy/60">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4 text-guaiamu-blue" />
            14 a 16 de Novembro
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-4 w-4 text-guaiamu-blue" />
            2 viajantes
          </span>
        </div>

        <div className="relative mt-3 flex items-center justify-between gap-2 rounded-full bg-surface-container-high px-4 py-2.5 shadow-sm">
          <div className="flex min-w-0 items-center gap-2">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-coral" />
            </span>
            <p className="truncate text-body-sm text-deep-navy">
              Próxima parada em <strong className="font-display font-extrabold text-coral">1h 45min</strong> · Embarque na Lancha
            </p>
          </div>
          <Clock3 className="h-4 w-4 shrink-0 text-guaiamu-blue" />
        </div>
      </section>

      {/* Condições do mar */}
      <section className="rounded-card bg-surface-container p-4 shadow-card">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-1.5 font-display text-label-lg font-bold text-deep-navy">
            <Waves className="h-[18px] w-[18px] text-guaiamu-blue" />
            Condições do Mar &amp; Tempo
          </h2>
          <Badge tone="green">Excelente</Badge>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-white/80 p-3 text-center">
            <span className="flex items-center justify-center gap-1 font-display text-headline-sm font-extrabold text-coral">
              <Thermometer className="h-4 w-4" />
              26°C
            </span>
            <span className="mt-0.5 block font-display text-label-sm text-deep-navy/55">Água tropical</span>
          </div>
          <div className="rounded-xl bg-white/80 p-3 text-center">
            <span className="flex items-center justify-center gap-1 font-display text-headline-sm font-extrabold text-guaiamu-blue">
              <Waves className="h-4 w-4" />
              0.4m
            </span>
            <span className="mt-0.5 block font-display text-label-sm text-deep-navy/55">Mar calmo</span>
          </div>
          <div className="rounded-xl bg-white/80 p-3 text-center">
            <span className="flex items-center justify-center gap-1 font-display text-headline-sm font-extrabold text-mangrove-green">
              <Wind className="h-4 w-4" />
              8 nós
            </span>
            <span className="mt-0.5 block font-display text-label-sm text-deep-navy/55">Brisa Sul</span>
          </div>
          <div className="rounded-xl bg-white/80 p-3 text-center">
            <span className="flex items-center justify-center gap-1 font-display text-headline-sm font-extrabold text-deep-navy">
              <Clock3 className="h-4 w-4" />
              14:20
            </span>
            <span className="mt-0.5 block font-display text-label-sm text-deep-navy/55">Maré baixa</span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-coastal-line pt-3">
          <p className="flex items-center gap-1.5 text-body-sm text-deep-navy/75">
            <CircleCheck className="h-4 w-4 shrink-0 text-guaiamu-blue" />
            Perfeito para navegação e mergulho na baía!
          </p>
          <span className="shrink-0 font-display text-label-sm text-deep-navy/45">08:15</span>
        </div>
      </section>

      {/* Seletor de dias */}
      <section aria-label="Dias da viagem" className="flex gap-1 rounded-xl bg-surface-container-low p-1">
        {DAYS.map((option) => {
          const active = day === option.id;
          return (
            <button
              key={option.id}
              onClick={() => setDay(option.id)}
              aria-pressed={active}
              className={cn(
                "flex-1 rounded-lg px-1 py-2 text-center transition active:scale-[0.98]",
                active ? "bg-guaiamu-blue text-white shadow-sm" : "text-deep-navy/60 hover:bg-white/70",
              )}
            >
              <span className="block font-display text-label-md font-bold">
                {option.weekday}, {option.date}
              </span>
              <span className={cn("mt-0.5 block font-display text-label-sm", active ? "text-ocean-blue" : "text-deep-navy/45")}>
                {option.status}
              </span>
            </button>
          );
        })}
      </section>

      {/* Mascote companheiro de viagem */}
      <section className="flex items-center gap-3 rounded-card bg-warm-sand p-3 ring-1 ring-coral/15">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white/70">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG.mascotExplorer} alt="Mascote Guaiamu explorador" className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <span className="font-display text-label-sm font-bold uppercase tracking-wide text-coral">Dica do Guaiamu</span>
          <p className="mt-1 text-body-sm leading-snug text-deep-navy/80">
            Sua viagem está tomando forma! Próximo embarque na Lancha Guaiamu Blue às 09:30 no Cais de Santa Luzia. Não esquece o protetor biodegradável!
          </p>
          <button
            onClick={() => showToast("Bora lá! Seu próximo embarque é às 09:30.")}
            className="mt-1.5 inline-flex items-center gap-1 font-display text-label-md font-bold text-guaiamu-blue hover:underline"
          >
            Bora lá!
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* Próxima parada */}
      <section className="relative overflow-hidden rounded-card bg-white p-4 shadow-float ring-1 ring-coral/25">
        <span className="pointer-events-none absolute -bottom-8 -right-6 h-24 w-24 rounded-full bg-coral/15 blur-2xl" />
        <div className="relative flex items-center justify-between gap-2">
          <span className="font-display text-label-sm font-bold uppercase tracking-[0.12em] text-coral">Próxima parada · 09:30</span>
          <Badge tone="coral">Embarque Náutico</Badge>
        </div>
        <h2 className="relative mt-2 font-display text-headline-md font-extrabold text-deep-navy">{NEXT_STOP.title}</h2>
        <p className="relative mt-1 flex items-center gap-1.5 text-body-sm text-deep-navy/60">
          <Anchor className="h-4 w-4 text-guaiamu-blue" />
          {NEXT_STOP.description}
        </p>
        <div className="relative mt-3 flex items-center justify-between rounded-xl bg-coastal-mist px-3 py-2.5">
          <div className="flex items-center gap-2">
            <Clock3 className="h-[18px] w-[18px] text-coral" />
            <div>
              <span className="block font-display text-label-md font-bold text-deep-navy">
                {alarmOn ? "Lembrete ativado" : "Lembrete desativado"}
              </span>
              <span className="block text-label-sm text-deep-navy/55">Alerta sonoro definido para 08:45</span>
            </div>
          </div>
          <button
            onClick={() => {
              setAlarmOn((current) => !current);
              showToast(alarmOn ? "Lembrete desativado." : "Lembrete salvo para 08:45.");
            }}
            className="shrink-0 font-display text-label-md font-bold text-coral underline"
          >
            {alarmOn ? "Ajustar" : "Ativar"}
          </button>
        </div>
        <div className="relative mt-3 flex items-center gap-2">
          <Link
            href="/map?place=cais-santa-luzia"
            className="guaiamu-secondary h-10 flex-1 text-label-md"
          >
            <Navigation className="h-4 w-4" />
            Abrir no mapa
          </Link>
          <Link href="/transport" className="guaiamu-primary h-10 flex-1 text-label-md">
            <Route className="h-4 w-4" />
            Como chegar
          </Link>
        </div>
      </section>

      {/* Linha do tempo */}
      <section>
        <div className="mb-3 flex items-end justify-between gap-2">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-headline-md font-bold text-deep-navy">Linha do Tempo</h2>
            <Badge tone="ocean">{day === 2 ? "Sábado" : day === 1 ? "Sexta" : "Domingo"}</Badge>
          </div>
          <span className="font-display text-label-md text-guaiamu-blue">Dia {day}</span>
        </div>

        {entries.length === 0 ? (
          <div className="rounded-card bg-white p-5 text-center shadow-card">
            <CalendarDays className="mx-auto h-8 w-8 text-guaiamu-blue" />
            <p className="mt-2 font-display text-label-lg font-bold text-deep-navy">Dia livre para explorar</p>
            <p className="mt-1 text-body-sm text-deep-navy/60">Que tal escolher entre os locais salvos logo abaixo?</p>
          </div>
        ) : (
          <div className="relative space-y-3 pl-7">
            <span className="absolute bottom-4 left-[9px] top-3 w-0.5 bg-surface-container-highest" aria-hidden="true" />
            {entries.map((entry) => {
              const Icon = ICONS[entry.icon];
              const isNext = entry.id === "it-2";
              const isDone = day === 1 || entry.id === "it-1";
              return (
                <div key={entry.id} className="relative">
                  <span
                    className={cn(
                      "absolute -left-7 top-2 flex h-5 w-5 items-center justify-center rounded-full ring-2 ring-white shadow-sm",
                      isNext
                        ? "animate-pulse bg-coral text-white"
                        : isDone
                          ? "bg-secondary-container text-on-secondary-container"
                          : "bg-surface-container-highest text-guaiamu-blue",
                    )}
                  >
                    {isDone ? <Check className="h-3 w-3" /> : <Icon className="h-3 w-3" />}
                  </span>
                  <article
                    className={cn(
                      "rounded-card bg-white p-3 shadow-sm",
                      isNext ? "p-4 shadow-float ring-1 ring-coral/25" : isDone ? "opacity-80" : "",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={cn("font-display text-label-sm font-bold uppercase tracking-wide", isNext ? "text-coral" : "text-guaiamu-blue")}>
                        {entry.time}
                        {entry.endTime ? ` – ${entry.endTime}` : ""} · {entry.title}
                      </span>
                      {isNext ? <Badge tone="coral">Próximo</Badge> : null}
                    </div>
                    <h3 className="mt-1 font-display text-label-lg font-bold text-deep-navy">{entry.title}</h3>
                    <p className="mt-0.5 flex items-start gap-1 text-body-sm text-deep-navy/60">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-guaiamu-blue" />
                      {entry.description}
                    </p>
                    {entry.id === "it-3" ? (
                      <div className="mt-2 flex items-center gap-2 rounded-xl bg-coastal-mist p-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={IMG.lagoaAzul} alt="Lagoa Azul" className="h-12 w-16 shrink-0 rounded-lg object-cover" />
                        <p className="text-body-sm text-deep-navy/65">Dica: leve câmera aquática para o snorkel.</p>
                      </div>
                    ) : null}
                  </article>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Ações rápidas */}
      <section className="grid grid-cols-2 gap-2">
        <button
          onClick={() => showToast("Nova parada adicionada ao planejamento.")}
          className="guaiamu-secondary h-11 justify-center text-label-md"
        >
          <Compass className="h-4 w-4" />
          Adicionar parada
        </button>
        <button
          onClick={() => {
            setAlarmOn((current) => !current);
            showToast(alarmOn ? "Alarme removido." : "Alarme definido para 08:45.");
          }}
          className="guaiamu-secondary h-11 justify-center text-label-md"
        >
          <Clock3 className="h-4 w-4" />
          Definir alarme
        </button>
        <Link href="/map" className="guaiamu-primary h-11 justify-center text-label-md">
          <MapPin className="h-4 w-4" />
          Ver mapa do roteiro
        </Link>
        <Link href="/transport" className="guaiamu-secondary h-11 justify-center text-label-md">
          <Route className="h-4 w-4" />
          Como chegar
        </Link>
      </section>

      {/* Prévia do trajeto */}
      <section className="relative h-44 overflow-hidden rounded-card shadow-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG.routeMap} alt="Mapa do trajeto náutico" className="absolute inset-0 h-full w-full object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-deep-navy/85 via-deep-navy/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
          <div>
            <span className="font-display text-label-sm font-bold uppercase tracking-wider text-ocean-blue">Trajeto Náutico de Hoje</span>
            <p className="font-display text-label-lg font-bold text-white">Cais Santa Luzia → Lagoa Azul → Gipóia</p>
          </div>
          <Link
            href="/map"
            aria-label="Abrir mapa interativo"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/90 text-guaiamu-blue shadow-md"
          >
            <Compass className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Locais salvos */}
      <section className="overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5">
        <button
          onClick={() => setSavedOpen((current) => !current)}
          aria-expanded={savedOpen}
          className="flex w-full items-center justify-between gap-3 p-4 text-left transition hover:bg-coastal-mist/50"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
              <Bookmark className="h-[18px] w-[18px]" />
            </span>
            <span>
              <span className="block font-display text-label-lg font-bold text-deep-navy">Locais Salvos para Amanhã</span>
              <span className="block text-body-sm text-deep-navy/55">4 praias marcadas para Domingo, 16 Nov</span>
            </span>
          </span>
          <ChevronRight className={cn("h-5 w-5 shrink-0 text-deep-navy/45 transition-transform", savedOpen && "rotate-90")} />
        </button>

        {savedOpen ? (
          <div className="space-y-2 px-3 pb-3">
            {SAVED_PLACES.map((spot) => {
              const place = PLACES.find((item) => item.id === spot.id);
              const alreadyPlanned = trip.includes(spot.id);
              const isBookmarked = saved.includes(spot.id);
              return (
                <div key={spot.id} className="flex items-center justify-between gap-2 rounded-xl bg-coastal-mist/70 p-2">
                  <Link href={`/map?place=${spot.id}`} className="flex min-w-0 items-center gap-2.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={spot.image} alt={spot.name} className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                    <span className="min-w-0">
                      <span className="flex items-center gap-1 truncate font-display text-label-md font-bold text-deep-navy">
                        {spot.name}
                        {isBookmarked ? <Bookmark className="h-3 w-3 shrink-0 fill-coral text-coral" /> : null}
                      </span>
                      <span className="block truncate text-label-sm text-deep-navy/55">
                        {spot.detail} · {place?.distance ?? "Ilha Grande"}
                      </span>
                    </span>
                  </Link>
                  <button
                    onClick={() => (alreadyPlanned ? showToast("Essa parada já está no seu roteiro.") : addToTrip(spot.id))}
                    aria-label={`Adicionar ${spot.name} ao roteiro`}
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full shadow-sm transition active:scale-90",
                      alreadyPlanned ? "bg-secondary-container text-on-secondary-container" : "bg-white text-guaiamu-blue",
                    )}
                  >
                    {alreadyPlanned ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                  </button>
                </div>
              );
            })}
          </div>
        ) : null}
      </section>

      <p className="text-center text-label-sm text-deep-navy/45">
        Condições atualizadas hoje, 08:15 · Confirme os horários antes de embarcar.
      </p>
    </div>
  );
}
