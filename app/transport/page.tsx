"use client";

import * as React from "react";
import Link from "next/link";
import {
  Anchor,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Clock3,
  Compass,
  Info,
  MapPin,
  Navigation,
  Route,
  Sailboat,
  ShieldCheck,
  Ship,
  Star,
  Sun,
  Ticket,
  Users,
  Waves,
  Wind,
  X,
} from "lucide-react";
import { getGuide, IMG, TRANSPORT_ROUTES } from "@/lib/data";
import { useApp } from "@/app/providers";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SaveButton } from "@/components/ui/SaveButton";
import { cn, formatBRL } from "@/lib/utils";
import type { Experience, TransportRoute } from "@/lib/types";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";

const PIER_TABS: Array<{ id: string; label: string }> = [
  { id: "todos", label: "Todos os cais (3)" },
  { id: "jacarei", label: "Conceição de Jacareí" },
  { id: "angra", label: "Angra dos Reis" },
  { id: "mangaratiba", label: "Mangaratiba" },
];

const ROUTE_TAGS: Record<string, string> = {
  jacarei: "Mais Rápida · 15 a 20 min",
  angra: "Opções Diversas · Flexboat & Escuna",
  mangaratiba: "Econômica · CCR Barcas",
};

const DEFAULT_TIMES: Record<string, string> = {
  jacarei: "09:30",
  angra: "10:00",
  mangaratiba: "08:00",
};

function priceLabel(route: TransportRoute) {
  if (route.id === "angra") return { main: "a partir de R$60", detail: "Faixa ilustrativa: R$ 60 a R$ 100" };
  if (route.id === "mangaratiba") return { main: "R$ 21,50", detail: "Tarifa ilustrativa por pessoa" };
  return { main: "R$ 70", detail: `Valor ilustrativo de ${route.mode.toLowerCase()} por pessoa` };
}

export default function TransportPage() {
  const { showToast } = useApp();
  const [pierFilter, setPierFilter] = React.useState("todos");
  const [selectedRoute, setSelectedRoute] = React.useState("jacarei");
  const [times, setTimes] = React.useState<Record<string, string>>(DEFAULT_TIMES);

  const routes = pierFilter === "todos" ? TRANSPORT_ROUTES : TRANSPORT_ROUTES.filter((route) => route.id === pierFilter);

  return (
    <div className="space-y-6 px-4 pb-10 pt-4">
      <section>
        <span className="guaiamu-kicker">Travessias ilustrativas · Baía de Ilha Grande</span>
        <h1 className="mt-1 font-display text-headline-lg font-extrabold tracking-tight text-deep-navy">
          Como chegar à Ilha Grande?
        </h1>
        <p className="mt-2 text-body-md leading-relaxed text-deep-navy/70">
          Compare embarques, horários, tipos de embarcações e valores das travessias até a Vila do Abraão.
        </p>
        <p className="mt-2 rounded-xl bg-warm-sand px-3 py-2 text-body-sm text-deep-navy/70">
          Demonstração: valores, horários e nomes de operadores são exemplos não validados. Confirme com o operador antes de embarcar.
        </p>

        <div className="mt-3 flex items-center gap-3 rounded-2xl bg-surface-container-high/80 p-3 shadow-sm">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
            <Waves className="h-[18px] w-[18px]" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 text-label-md font-bold text-deep-navy">
              <span className="h-2 w-2 rounded-full bg-mangrove-green" />
              Condição do Canal (exemplo): Mar Calmo
            </p>
            <p className="truncate text-body-sm text-deep-navy/70">Exemplo: vento 8 nós · travessias regulares</p>
          </div>
          <Info className="h-5 w-5 shrink-0 text-deep-navy/65" />
        </div>
      </section>

      {/* Mascote navegador */}
      <section className="relative overflow-hidden rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
        <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary-soft/70 blur-2xl" />
        <div className="relative flex items-start gap-4">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-surface-container-low">
            <GuaiamuMascot pose="navigator" size={80} label="Guaiamu navegador" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="flex items-center gap-1 text-label-sm font-bold uppercase tracking-wide text-coral-ink">
              <Sun className="h-3.5 w-3.5" />
              Dica do Guaiamu
            </span>
            <h2 className="mt-0.5 font-display text-headline-sm font-bold text-deep-navy">Segredo de Marinheiro!</h2>
            <p className="mt-1 text-body-sm leading-snug text-deep-navy/70">
              No exemplo deste caderno, <strong className="font-bold text-deep-navy">Conceição de Jacareí</strong> aparece como o embarque mais rápido (15 a 20 min). Em{" "}
              <strong className="font-bold text-deep-navy">Angra dos Reis</strong>, a ilustração mostra mais opções de flexboats e escunas. Confirme a operação real antes de viajar.
            </p>
          </div>
        </div>
      </section>

      {/* Filtro de portos */}
      <section>
        <div className="mb-2 flex items-center justify-between gap-2">
          <h2 className="font-display text-headline-sm font-bold text-deep-navy">Pontos de Partida</h2>
          <span className="text-label-sm text-guaiamu-blue">3 portos de exemplo</span>
        </div>
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {PIER_TABS.map((tab) => {
            const active = pierFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setPierFilter(tab.id)}
                aria-pressed={active}
                className={cn(
                  "guaiamu-chip h-11 border",
                  active
                    ? "border-guaiamu-blue bg-guaiamu-blue text-white shadow-float"
                    : "border-coastal-line bg-white text-deep-navy/70 hover:bg-primary-soft",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Comparador de travessias */}
      <section className="space-y-4">
        {routes.map((route) => {
          const price = priceLabel(route);
          const selected = selectedRoute === route.id;
          const time = times[route.id] ?? route.departures[0];
          return (
            <article
              key={route.id}
              aria-labelledby={`route-title-${route.id}`}
              className={cn(
                "relative rounded-card bg-white p-4 shadow-card transition",
                selected ? "ring-2 ring-guaiamu-blue/70" : "ring-1 ring-deep-navy/5 hover:shadow-float",
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <Badge tone={route.id === "mangaratiba" ? "sand" : route.id === "jacarei" ? "green" : "ocean"}>
                  {ROUTE_TAGS[route.id]}
                </Badge>
                <Badge tone="glass" icon={<ShieldCheck className="h-3 w-3 text-green-ink" />}>
                  Cadastur/Capitania · ilustrativo
                </Badge>
              </div>
              <p className="mt-2 text-label-sm leading-snug text-deep-navy/70">
                Operadores, tarifas e horários apresentados como exemplos não validados; confirme com a operadora antes de embarcar.
              </p>

              <div className="mt-3 flex items-center gap-3">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-coastal-mist">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={route.image} alt={`Embarcação de ${route.origin}`} className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 id={`route-title-${route.id}`} className="font-display text-headline-sm font-bold leading-snug text-deep-navy">
                    {route.origin} → {route.destination}
                  </h3>
                  <p className="mt-0.5 flex items-start gap-1 text-body-sm text-deep-navy/70">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-guaiamu-blue" />
                    {route.note}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-coastal-mist/80 p-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-soft font-display text-label-md font-bold text-guaiamu-blue">
                    {TRANSPORT_ROUTES.findIndex((item) => item.id === route.id) + 1}
                  </span>
                  <span>
                    <span className="block text-label-sm text-deep-navy/70">Próxima saída</span>
                    <span className="block font-display text-label-lg font-bold text-guaiamu-blue">{time}</span>
                  </span>
                </div>
                <span className="h-6 w-px bg-coastal-line" />
                <div>
                  <span className="block text-label-sm text-deep-navy/70">Duração</span>
                  <span className="block text-label-md font-bold text-deep-navy">{route.duration}</span>
                </div>
                <span className="h-6 w-px bg-coastal-line" />
                <div className="text-right">
                  <span className="block text-label-sm text-deep-navy/70">Valor</span>
                  <span className="block text-label-md font-bold text-deep-navy">{price.main}</span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 text-body-sm text-deep-navy/70">
                <p className="flex items-start gap-2">
                  <Ship className="mt-0.5 h-4 w-4 shrink-0 text-guaiamu-blue" />
                  <span><strong className="block font-bold text-deep-navy">Embarcação</strong>{route.mode}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Anchor className="mt-0.5 h-4 w-4 shrink-0 text-guaiamu-blue" />
                  <span><strong className="block font-bold text-deep-navy">Cais</strong>{route.pier}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-guaiamu-blue" />
                  <span><strong className="block font-bold text-deep-navy">Operador</strong>{route.operator}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-guaiamu-blue" />
                  <span><strong className="block font-bold text-deep-navy">Referência</strong>{route.verifiedAt} · ilustrativo</span>
                </p>
              </div>

              <div className="mt-3">
                <p className="mb-2 flex items-center gap-1.5 text-label-md font-bold text-deep-navy">
                  <CalendarDays className="h-3.5 w-3.5 text-guaiamu-blue" />
                  Horários de saída
                </p>
                <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                  {route.departures.map((departure) => {
                    const active = time === departure;
                    return (
                      <button
                        key={departure}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setTimes((current) => ({ ...current, [route.id]: departure }));
                          showToast(`${departure} selecionado (horário ilustrativo): ${route.origin} → Abraão.`);
                        }}
                        className={cn(
                          "guaiamu-chip h-11 border text-label-sm",
                          active
                            ? "border-guaiamu-blue bg-primary-soft text-guaiamu-blue"
                            : "border-coastal-line bg-white text-deep-navy/70",
                        )}
                      >
                        {departure}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-label-md font-bold text-deep-navy ring-1 ring-coastal-line">
                  <Route className="h-4 w-4 text-coral-ink" />
                  {time} → Abraão
                  <span className="ml-auto font-normal text-deep-navy/70">{price.detail}</span>
                </p>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedRoute(route.id)}
                  className={cn(
                    "inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-4 text-label-md font-bold transition",
                    selected
                      ? "bg-guaiamu-blue text-white"
                      : "border border-coastal-line bg-white text-deep-navy hover:bg-primary-soft",
                  )}
                >
                  {selected ? <Check className="h-4 w-4" aria-hidden="true" /> : null}
                  {selected ? "Travessia selecionada" : "Selecionar travessia"}
                </button>
                <Button
                  className="flex-1"
                  onClick={() => showToast(`${route.departures.length} horários ilustrativos para ${route.origin}.`)}
                >
                  <Clock3 className="h-4 w-4" />
                  Ver horários de exemplo
                </Button>
                <Link
                  href={`/map?place=${route.id}`}
                  className="guaiamu-secondary h-11 shrink-0 px-4 text-label-md"
                >
                  <MapPin className="h-4 w-4" />
                  Cais
                </Link>
              </div>
            </article>
          );
        })}
      </section>

      {/* Mapa dos embarques */}
      <section>
        <div className="mb-2 flex items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-headline-sm font-bold text-deep-navy">Mapa dos Embarques</h2>
            <p className="text-body-sm text-deep-navy/70">Veja a distância dos três cais até a Ilha Grande</p>
          </div>
          <Navigation className="h-6 w-6 text-guaiamu-blue" />
        </div>
        <div className="relative h-48 overflow-hidden rounded-card shadow-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG.transportMap} alt="Mapa dos cais de embarque para Ilha Grande" className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute inset-0 bg-gradient-to-t from-deep-navy/85 via-deep-navy/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3">
            <p className="flex items-center gap-2 text-label-md font-bold text-white">
              <Compass className="h-5 w-5 text-ocean-blue" />
              3 Portos de Conexão Ativos
            </p>
            <Link
              href="/map"
              className="flex h-11 items-center rounded-full bg-white/90 px-3 text-label-sm font-bold text-guaiamu-blue backdrop-blur-md"
            >
              Abrir interativo
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="flex items-center gap-2 font-display text-headline-sm font-bold text-deep-navy">
          <Check className="h-5 w-5 text-guaiamu-blue" />
          Dicas Práticas &amp; Normas Caiçaras
        </h2>
        <div className="rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
          <h3 className="text-label-lg font-bold text-deep-navy">Estacionamentos seguros</h3>
          <p className="mt-1 text-body-sm leading-relaxed text-deep-navy/70">
            Exemplo ilustrativo: em Conceição e Angra, pátios cobertos com monitoramento 24h e diárias entre R$ 35 e R$ 60. Serviços e valores não validados — confirme no local e com antecedência em feriados.
          </p>
        </div>
        <div className="rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
          <h3 className="text-label-lg font-bold text-deep-navy">O que levar · Dica da mala</h3>
          <p className="mt-1 text-body-sm leading-relaxed text-deep-navy/70">
            As ruas da Vila do Abraão são de areia fofa. Prefira mochilões ou contrate os carroceiros de bagagem no próprio desembarque do cais.
          </p>
        </div>
      </section>

      <footer className="rounded-xl bg-surface-container-high/60 p-4 text-center">
        <p className="text-body-sm italic text-deep-navy/70">
          “Horários e disponibilidade podem mudar conforme clima, temporada e operação. Confirme antes de embarcar.”
        </p>
      </footer>

      <div className="sticky bottom-20 z-30 mx-auto">
        <Button
          fullWidth
          variant="soft"
          size="lg"
          onClick={() => showToast("Central de Travessias: fale com a Guaiamu antes de embarcar.")}
        >
          <Info className="h-[18px] w-[18px]" />
          Central de Travessias &amp; Dúvidas
        </Button>
      </div>
    </div>
  );
}

/**
 * Ilha cliente do detalhe de experiência. Fica neste arquivo para que
 * app/experience/[id]/page.tsx permaneça Server Component e possa exportar
 * generateStaticParams() sem violar a regra do Next.js.
 */
export function ExperienceDetailClient({ experience }: { experience: Experience }) {
  const { showToast } = useApp();
  const guide = getGuide(experience.guideId);
  const photos = React.useMemo(() => [experience.image, ...experience.gallery], [experience]);
  const [photoIndex, setPhotoIndex] = React.useState(0);

  const reviews = [
    {
      name: "Camila Fernandes",
      place: "São Paulo · Há 3 dias",
      text: "Experiência impecável! O capitão desviou do tumulto e chegamos na Lagoa Azul com o mar parecendo um espelho. Recomendo demais!",
    },
    {
      name: "Lucas Hoffmann",
      place: "Berlim, Alemanha · Há 1 semana",
      text: "Lancha moderna, guia atencioso e snorkel nas Botinas com cardumes coloridos. Foi o melhor passeio da nossa viagem!",
    },
  ];

  return (
    <div className="pb-44 md:pb-8 md:pr-80">
      <div className="flex items-center justify-between gap-3 px-4 pb-3 pt-4">
        <Link href="/search" className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-deep-navy shadow-card">
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <span className="text-label-lg font-bold text-deep-navy">Experiência</span>
        <button
          aria-label="Compartilhar experiência"
          onClick={() => showToast("Link da experiência copiado para compartilhar!")}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-deep-navy shadow-card"
        >
          <ArrowRight className="h-[18px] w-[18px]" />
        </button>
      </div>

      {/* Galeria com estado local */}
      <section className="px-4">
        <div className="relative overflow-hidden rounded-card bg-coastal-mist shadow-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photos[photoIndex]}
            alt={`${experience.title} — foto ${photoIndex + 1}`}
            className="aspect-[4/3] w-full object-cover"
          />
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-deep-navy/65 px-3 py-1.5 font-display text-label-sm font-bold text-white backdrop-blur-md">
            <Camera className="h-3.5 w-3.5" />
            {photoIndex + 1}/{photos.length} Fotos
          </span>
          <SaveButton id={experience.id} className="absolute right-3 top-3" />
        </div>
        <div className="no-scrollbar -mx-4 mt-2 flex gap-2 overflow-x-auto px-4">
          {photos.map((photo, index) => (
            <button
              key={`${photo}-${index}`}
              onClick={() => setPhotoIndex(index)}
              aria-label={`Ver foto ${index + 1}`}
              aria-pressed={photoIndex === index}
              className={cn(
                "h-14 w-16 shrink-0 overflow-hidden rounded-xl ring-2 transition",
                photoIndex === index ? "ring-guaiamu-blue" : "ring-transparent opacity-75 hover:opacity-100",
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo} alt={`Miniatura ${index + 1}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </section>

      {/* Cartão de reserva fixo no desktop (o mobile usa a barra inferior) */}
      <aside className="fixed right-6 top-28 z-30 hidden w-72 rounded-card bg-white p-4 shadow-float ring-1 ring-guaiamu-blue/15 md:block xl:right-10">
        <span className="guaiamu-kicker">Simular reserva</span>
        <p className="mt-1 text-headline-sm font-bold leading-snug text-deep-navy">{experience.title}</p>
        <div className="mt-3 flex items-end gap-2">
          <strong className="font-display text-headline-md font-extrabold text-guaiamu-blue">{formatBRL(experience.price)}</strong>
          <span className="pb-1 text-label-sm text-deep-navy/70">/ pessoa</span>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-label-sm text-deep-navy/70">
          <Star className="h-3.5 w-3.5 fill-coral-ink text-coral-ink" />
          {experience.rating.toFixed(2)} · {experience.reviews} avaliações
        </p>
        <Button
          fullWidth
          className="mt-4"
          onClick={() => showToast("Simulação — nenhuma vaga foi reservada")}
        >
          Ver exemplo de reserva
          <ArrowRight className="h-4 w-4" />
        </Button>
        <p className="mt-3 flex items-center gap-1.5 text-label-sm text-green-ink">
          <ShieldCheck className="h-3.5 w-3.5" />
          Sem reserva, pagamento ou prazo contratual nesta demonstração
        </p>
      </aside>

      <section className="mt-4 space-y-3 px-4">
        <div className="flex flex-wrap items-center gap-2">
          {experience.badge ? (
            <Badge tone={experience.badgeTone ?? "blue"} icon={<Star className="h-3 w-3" />}>
              {experience.badge}
            </Badge>
          ) : null}
          <Badge tone="green" icon={<BadgeCheck className="h-3 w-3" />}>
            Cadastur: exemplo não validado
          </Badge>
          <Badge tone="ocean" icon={<ShieldCheck className="h-3 w-3" />}>
            Certificação ilustrativa
          </Badge>
          <Badge tone="sand" icon={<Sun className="h-3 w-3" />}>
            Super Guia Local · ilustrativo
          </Badge>
        </div>

        <div>
          <h1 className="font-display text-headline-lg font-extrabold leading-tight tracking-tight text-deep-navy">
            {experience.title}
          </h1>
          <p className="mt-1.5 flex items-center gap-1.5 text-body-sm text-deep-navy/70">
            <MapPin className="h-4 w-4 shrink-0 text-guaiamu-blue" />
            {experience.location}
            <Link href="/map" className="font-bold text-guaiamu-blue hover:underline">
              Ver mapa
            </Link>
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-label-md text-deep-navy/70">
            <Star className="h-4 w-4 fill-coral-ink text-coral-ink" />
            <strong className="text-deep-navy">{experience.rating.toFixed(2)}</strong>
            <span>({experience.reviews} avaliações)</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-primary-soft p-3">
            <span className="flex items-center gap-1.5 text-label-sm font-bold uppercase text-guaiamu-blue">
              <Ticket className="h-3.5 w-3.5" /> Valor
            </span>
            <strong className="mt-1 block font-display text-label-lg font-extrabold text-deep-navy">
              {formatBRL(experience.price)} / pessoa
            </strong>
          </div>
          <div className="rounded-xl bg-coastal-mist p-3">
            <span className="flex items-center gap-1.5 text-label-sm font-bold uppercase text-guaiamu-blue">
              <Clock className="h-3.5 w-3.5" /> Duração
            </span>
            <strong className="mt-1 block font-display text-label-lg font-extrabold text-deep-navy">{experience.duration}</strong>
          </div>
          <div className="rounded-xl bg-coastal-mist p-3">
            <span className="flex items-center gap-1.5 text-label-sm font-bold uppercase text-guaiamu-blue">
              <Users className="h-3.5 w-3.5" /> Grupo
            </span>
            <strong className="mt-1 block font-display text-label-lg font-extrabold text-deep-navy">
              Até {experience.vessel.capacity} pessoas
            </strong>
          </div>
          <div className="rounded-xl bg-warm-sand p-3">
            <span className="flex items-center gap-1.5 text-label-sm font-bold uppercase text-coral-ink">
              <Anchor className="h-3.5 w-3.5" /> Embarque
            </span>
            <strong className="mt-1 block font-display text-label-lg font-extrabold text-deep-navy">{experience.departure}</strong>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section className="mt-5 px-4">
        <div className="rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
          <span className="guaiamu-kicker">Visão geral</span>
          <h2 className="mt-0.5 font-display text-headline-sm font-bold text-deep-navy">Sobre</h2>
          <p className="mt-2 text-body-md leading-relaxed text-deep-navy/70">
            Navegue por {experience.location} a bordo do {experience.vessel.name} ({experience.vessel.feet} pés, {experience.vessel.engine}).{" "}
            {experience.kicker}. Roteiro ilustrativo com paradas para banho, snorkel e tempo para fotografar cada enseada. As condições de segurança são informação ilustrativa, não garantia — confirme a operação com o responsável.
          </p>
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-surface-container px-3 py-2.5">
            <Waves className="h-[18px] w-[18px] shrink-0 text-guaiamu-blue" />
            <p className="text-body-sm text-deep-navy/75">
              <strong className="font-bold">Mar de Angra (exemplo):</strong> águas calmas e transparentes · 26°C · vento 8 nós.
            </p>
          </div>
        </div>
      </section>

      {/* Anfitrião */}
      {guide ? (
        <section className="mt-5 px-4">
          <h2 className="mb-2 font-display text-headline-sm font-bold text-deep-navy">Seu anfitrião</h2>
          <div className="flex items-center gap-3 rounded-card bg-white p-3 shadow-card ring-1 ring-deep-navy/5">
            <Link href={`/guide/${guide.id}`} className="h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-ocean-blue/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={guide.image} alt={guide.name} className="h-full w-full object-cover" />
            </Link>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 truncate text-label-lg font-bold text-deep-navy">
                {guide.name}
                <BadgeCheck className="h-4 w-4 shrink-0 text-guaiamu-blue" />
              </p>
              <p className="truncate text-body-sm text-deep-navy/70">{guide.role}</p>
              <p className="mt-0.5 text-label-sm text-deep-navy/70">
                {guide.years} anos navegando · Cadastur {guide.cadastur} (exemplo não validado)
              </p>
            </div>
            <Link
              href={`/guide/${guide.id}`}
              aria-label={`Ver perfil de ${guide.name}`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue"
            >
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      ) : null}

      {/* Roteiro */}
      <section className="mt-5 px-4">
        <div className="mb-3 flex items-end justify-between gap-2">
          <div>
            <span className="guaiamu-kicker">Passo a passo</span>
            <h2 className="font-display text-headline-sm font-bold text-deep-navy">Roteiro &amp; Paradas</h2>
          </div>
          <button
            onClick={() => showToast("Roteiro salvo para consultar durante o passeio.")}
            className="flex min-h-11 items-center text-label-md font-bold text-guaiamu-blue hover:underline"
          >
            Salvar roteiro
          </button>
        </div>
        <div className="relative space-y-3 pl-7">
          <span className="absolute bottom-4 left-[9px] top-3 w-0.5 bg-surface-container-highest" aria-hidden="true" />
          {experience.itinerary.map((stop, index) => (
            <div key={`${stop.time}-${stop.title}`} className="relative">
              <span className="absolute -left-7 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary-soft font-display text-label-sm font-bold text-guaiamu-blue ring-2 ring-white">
                {index + 1}
              </span>
              <article className="rounded-card bg-white p-3 shadow-sm ring-1 ring-deep-navy/5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-label-lg font-bold text-deep-navy">{stop.title}</h3>
                  <Badge tone="ocean">{stop.time}</Badge>
                </div>
                <p className="mt-1 text-body-sm leading-snug text-deep-navy/70">{stop.description}</p>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* Inclui / não inclui */}
      <section className="mt-5 grid gap-3 px-4 sm:grid-cols-2">
        <div className="rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
          <h2 className="flex items-center gap-1.5 font-display text-headline-sm font-bold text-deep-navy">
            <Check className="h-4 w-4 text-green-ink" />
            O que está incluso
          </h2>
          <ul className="mt-3 space-y-2">
            {experience.includes.map((item) => (
              <li key={item} className="flex items-start gap-2 text-body-sm text-deep-navy/70">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-ink" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
          <h2 className="flex items-center gap-1.5 font-display text-headline-sm font-bold text-deep-navy">
            <X className="h-4 w-4 text-coral-ink" />
            O que não está incluso
          </h2>
          <ul className="mt-3 space-y-2">
            {experience.excludes.map((item) => (
              <li key={item} className="flex items-start gap-2 text-body-sm text-deep-navy/70">
                <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-coral-ink" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-start gap-1.5 rounded-xl bg-warm-sand p-2.5 text-body-sm text-deep-navy/70">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-coral-ink" />
            Leve protetor biodegradável, toalha e dinheiro ou Pix para o almoço.
          </p>
        </div>
      </section>

      {/* Segurança */}
      <section className="mt-5 px-4">
        <h2 className="mb-2 flex items-center gap-1.5 font-display text-headline-sm font-bold text-deep-navy">
          <ShieldCheck className="h-[18px] w-[18px] text-guaiamu-blue" />
          Segurança
        </h2>
        <div className="flex flex-wrap gap-2">
          {experience.safety.map((item) => (
            <span key={item} className="guaiamu-chip border border-mangrove-green/25 bg-secondary-container text-on-secondary-container">
              <Check className="h-3.5 w-3.5" />
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Avaliações */}
      <section className="mt-5 px-4">
        <div className="mb-2 flex items-end justify-between gap-2">
          <h2 className="font-display text-headline-sm font-bold text-deep-navy">Avaliações</h2>
          <span className="flex items-center gap-1 text-label-md font-bold text-deep-navy/70">
            <Star className="h-3.5 w-3.5 fill-coral-ink text-coral-ink" />
            {experience.rating.toFixed(2)} · {experience.reviews} viajantes
          </span>
        </div>
        <div className="space-y-2">
          {reviews.map((review) => (
            <article key={review.name} className="rounded-card bg-white p-3 shadow-sm ring-1 ring-deep-navy/5">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-label-md font-bold text-guaiamu-blue">
                  {review.name.split(" ").map((part) => part[0]).join("")}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-label-md font-bold text-deep-navy">{review.name}</p>
                  <p className="text-label-sm text-deep-navy/70">{review.place}</p>
                </div>
                <span className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-3 w-3 fill-coral-ink text-coral-ink" />
                  ))}
                </span>
              </div>
              <p className="mt-2 text-body-sm leading-relaxed text-deep-navy/70">{review.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Barra fixa de reserva */}
      <div className="fixed bottom-[calc(5.5rem+var(--safe-bottom))] left-1/2 z-40 w-full max-w-md -translate-x-1/2 border-t border-coastal-line bg-white/95 px-4 py-3 shadow-nav backdrop-blur-md md:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 shrink-0">
            <span className="block text-label-sm text-deep-navy/70">A partir de</span>
            <strong className="block font-display text-headline-sm font-extrabold text-guaiamu-blue">
              {formatBRL(experience.price)}
            </strong>
            <span className="block text-label-sm text-deep-navy/70">/ pessoa</span>
          </div>
          <div className="min-w-0 flex-1">
            <Button
              fullWidth
              onClick={() => showToast("Simulação — nenhuma vaga foi reservada")}
            >
              Ver exemplo de reserva
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
