"use client";

import * as React from "react";
import Link from "next/link";
import {
  Anchor,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Compass,
  Eye,
  FileText,
  Heart,
  MessageSquare,
  Pencil,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { DASHBOARD, EXPERIENCES, IMG } from "@/lib/data";
import type { Experience } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Input } from "@/components/ui/Input";
import { useApp } from "@/app/providers";
import { cn, formatBRL } from "@/lib/utils";

const METRIC_ICONS = {
  eye: Eye,
  heart: Heart,
  compass: Compass,
  message: MessageSquare,
} as const;

const QUICK_ACTIONS = [
  { label: "Atualizar Disponibilidade", icon: CalendarDays, toast: "Disponibilidade sincronizada com a maré." },
  { label: "Cadastrar Embarcação", icon: Anchor, toast: "Cadastro de embarcação iniciado." },
  { label: "Mensagens (6)", icon: MessageSquare, toast: "6 mensagens aguardando resposta." },
] as const;

const ACTIVE_STATS = [
  { views: 480, bookings: 12 },
  { views: 892, bookings: 14 },
] as const;

export default function DashboardPage() {
  const { showToast } = useApp();
  const [publishOpen, setPublishOpen] = React.useState(false);
  const [draft, setDraft] = React.useState({ title: "", price: "180", duration: "5h de duração" });
  const [published, setPublished] = React.useState<Experience[]>([]);
  const baseExperiences = React.useMemo(
    () =>
      EXPERIENCES.filter(
        (experience) =>
          experience.id === "expedicao-ilhas-secretas" || experience.id === "volta-completa-ilha-grande",
      ),
    [],
  );
  const experiences = [...baseExperiences, ...published];

  function publish() {
    const title = draft.title.trim();
    if (!title) {
      showToast("Dê um nome para a nova experiência.");
      return;
    }
    const template = baseExperiences[0];
    setPublished((current) => [
      {
        ...template,
        id: `nova-experiencia-${current.length + 1}`,
        title,
        price: Number(draft.price) || 180,
        duration: draft.duration || template.duration,
        badge: "Nova experiência",
        badgeTone: "green",
      },
      ...current,
    ]);
    setDraft({ title: "", price: "180", duration: "5h de duração" });
    setPublishOpen(false);
    showToast("Experiência publicada e já visível para viajantes!");
  }

  return (
    <div className="animate-fade-up pb-6">
      <section className="relative overflow-hidden bg-deep-navy px-4 pb-5 pt-4">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-ocean-blue/20" />
        <div className="pointer-events-none absolute -bottom-20 left-4 h-40 w-40 rounded-full bg-guaiamu-blue/20" />
        <div className="relative flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-ocean-blue" />
          <span className="font-display text-label-md font-bold text-white/90">
            Baía da Ilha Grande • Mar Calmo
          </span>
        </div>
        <div className="relative mt-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mangrove-green/20 px-2.5 py-1 font-display text-label-sm font-bold text-white">
            <CheckCircle2 className="h-3.5 w-3.5 text-ocean-blue" />
            Operação Ativa
          </span>
          <span className="flex h-10 w-10 items-center gap-1 rounded-full bg-white/15 px-2 text-white backdrop-blur-md">
            <span className="text-body-sm">🌊</span>
            <span className="text-label-sm font-bold">26°C</span>
          </span>
        </div>
        <h1 className="relative mt-4 font-display text-headline-hero font-extrabold text-white">Olá, Capitão Renan!</h1>
        <p className="relative mt-2 max-w-sm text-body-md leading-snug text-white/80">
          Vamos colocar sua próxima experiência no mapa? A temporada de verão em Angra e Ilha Grande está em ritmo
          acelerado.
        </p>
      </section>

      <div className="px-4 pt-4">
        <section className="overflow-hidden rounded-card bg-warm-sand p-4 ring-1 ring-coral/15">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-coral shadow-sm">
                <TrendingUp className="h-5 w-5" />
              </span>
              <h2 className="font-display text-headline-sm font-bold text-deep-navy">Semana de Alta Procura</h2>
            </div>
            <Badge tone="coral">86% ocupadas</Badge>
          </div>
          <p className="mt-3 font-display text-headline-sm font-bold text-deep-navy">
            Suas lanchas estão <span className="text-coral">86% ocupadas</span> para o fim de semana!
          </p>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white">
            <div className="h-full rounded-full bg-coastal-gradient" style={{ width: "86%" }} />
          </div>
          <p className="mt-2 text-body-sm text-deep-navy/70">
            Abra novas vagas para a Praia do Dentista e aproveite a maré favorável.
          </p>
          <button onClick={() => setPublishOpen(true)} className="guaiamu-primary mt-3 w-full">
            <Anchor className="h-5 w-5" />
            Publicar uma nova experiência
          </button>
        </section>

        <section className="mt-4 grid grid-cols-2 gap-2">
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action.label}
              onClick={() => showToast(action.toast)}
              className="flex min-h-[4.5rem] items-center gap-2.5 rounded-2xl bg-white p-3 text-left shadow-card ring-1 ring-deep-navy/5 transition hover:bg-coastal-mist active:scale-[0.98]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
                <action.icon className="h-4 w-4" />
              </span>
              <span className="font-display text-label-md font-bold text-deep-navy">{action.label}</span>
            </button>
          ))}
          <Link
            href="/profile"
            className="flex min-h-[4.5rem] items-center gap-2.5 rounded-2xl bg-white p-3 text-left shadow-card ring-1 ring-deep-navy/5 transition hover:bg-coastal-mist active:scale-[0.98]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
              <Pencil className="h-4 w-4" />
            </span>
            <span className="font-display text-label-md font-bold text-deep-navy">Editar Perfil</span>
          </Link>
        </section>

        <section className="mt-6">
          <div className="flex items-end justify-between gap-2">
            <div>
              <span className="guaiamu-kicker">Desempenho</span>
              <h2 className="font-display text-headline-md font-bold text-deep-navy">Métricas Operacionais</h2>
            </div>
            <span className="text-label-sm text-deep-navy/50">Últimos 30 dias</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {DASHBOARD.metrics.map((metric) => {
              const Icon = METRIC_ICONS[metric.icon];
              return (
                <div key={metric.label} className="rounded-card bg-white p-3 shadow-card ring-1 ring-deep-navy/5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-display text-label-sm font-bold text-mangrove-green">{metric.delta}</span>
                  </div>
                  <p className="mt-2 font-display text-headline-sm font-extrabold text-deep-navy">{metric.value}</p>
                  <p className="text-label-sm text-deep-navy/55">{metric.label}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-6">
          <div className="flex items-end justify-between gap-2">
            <div>
              <span className="guaiamu-kicker">Seus passeios</span>
              <h2 className="font-display text-headline-md font-bold text-deep-navy">Minhas Experiências</h2>
            </div>
            <button
              onClick={() => showToast(`Você tem ${experiences.length} experiências cadastradas.`)}
              className="font-display text-label-md font-bold text-guaiamu-blue"
            >
              Ver todas
            </button>
          </div>
          <div className="mt-3 space-y-3">
            {experiences.map((experience, index) => {
              const stats = ACTIVE_STATS[index] ?? { views: 128, bookings: 3 };
              return (
                <article key={experience.id} className="overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5">
                  <div className="relative h-32 bg-coastal-mist">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={experience.image} alt={experience.title} className="h-full w-full object-cover" loading="lazy" />
                    <span className="absolute left-3 top-3">
                      <Badge tone="green">{experience.badge ?? "Ativo"}</Badge>
                    </span>
                    <span className="absolute bottom-3 right-3 rounded-full bg-deep-navy/70 px-2.5 py-1 font-display text-label-sm font-bold text-white backdrop-blur-md">
                      {index === 1 ? "Vagas Esgotando (2 restantes)" : "Ativo • Alta Temporada"}
                    </span>
                  </div>
                  <div className="p-3.5">
                    <h3 className="font-display text-headline-sm font-bold leading-snug text-deep-navy">
                      {experience.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-label-sm text-deep-navy/60">
                      <span className="font-display text-headline-sm font-extrabold text-guaiamu-blue">
                        {formatBRL(experience.price)}
                      </span>
                      <span>/pessoa</span>
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {index === 0 ? "Amanhã, 09:30" : "Sábado, 08:00"}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-4 text-label-sm text-deep-navy/55">
                      <span className="inline-flex items-center gap-1">
                        <Eye className="h-3.5 w-3.5" />
                        {stats.views} visualizações
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        {stats.bookings} reservas
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 border-t border-coastal-line pt-3">
                      <button
                        onClick={() => showToast(`Editando ${experience.title}`)}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-coastal-mist font-display text-label-md font-bold text-deep-navy transition active:scale-95"
                      >
                        <Pencil className="h-4 w-4" />
                        Editar
                      </button>
                      <button
                        onClick={() => showToast("Vagas atualizadas para a próxima saída.")}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-guaiamu-blue font-display text-label-md font-bold text-white transition active:scale-95"
                      >
                        <Users className="h-4 w-4" />
                        Gerenciar Vagas
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-6 rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h2 className="font-display text-headline-sm font-bold text-deep-navy">Documentos &amp; Verificações</h2>
            <span className="ml-auto font-display text-label-md font-bold text-guaiamu-blue">3/4 Validados</span>
          </div>
          <div className="mt-3 space-y-2">
            {DASHBOARD.documents.map((document) => (
              <div key={document.title} className="rounded-2xl bg-coastal-mist p-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-guaiamu-blue shadow-sm">
                    <FileText className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-label-lg font-bold text-deep-navy">{document.title}</p>
                    <p className="text-label-sm text-deep-navy/55">{document.detail}</p>
                  </div>
                  {document.tone === "coral" ? (
                    <button
                      onClick={() => showToast("Renovação do seguro iniciada.")}
                      className="shrink-0 rounded-full bg-coral px-3 py-1.5 font-display text-label-sm font-bold text-white"
                    >
                      {document.status}
                    </button>
                  ) : (
                    <span className="flex shrink-0 items-center gap-1 font-display text-label-sm font-bold text-mangrove-green">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {document.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <a
          href="https://wa.me/5524998821234?text=Ol%C3%A1%20Capitania%20Guaiamu!"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center gap-3 rounded-card bg-coastal-gradient p-4 text-white shadow-float transition active:scale-[0.98]"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20">
            <Phone className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-headline-sm font-bold">Capitania &amp; Suporte Guaiamu</span>
            <span className="block text-body-sm text-white/80">
              Atendimento caiçara direto no cais de Santa Luzia
            </span>
          </span>
          <ChevronRight className="h-5 w-5 shrink-0" />
        </a>

        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-warm-sand p-3 text-body-sm text-deep-navy/70">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG.mascotCaptain} alt="Capitão Guaiamu" className="h-10 w-10 shrink-0 rounded-full object-cover" />
          <span>
            <strong className="font-display font-bold">Dica do dia:</strong> maré favorável para o Dentista a partir
            das 09h30. Bora navegar!
          </span>
        </div>
      </div>

      <BottomSheet
        open={publishOpen}
        onClose={() => setPublishOpen(false)}
        title="Publicar nova experiência"
        subtitle="Compartilhe um passeio com os viajantes do Guaiamu."
        footer={
          <div className="flex gap-2">
            <button onClick={() => setPublishOpen(false)} className="guaiamu-secondary flex-1 text-label-md">
              Cancelar
            </button>
            <button onClick={publish} className="guaiamu-primary flex-1 text-label-md" disabled={!draft.title.trim()}>
              <CheckCircle2 className="h-4 w-4" />
              Publicar
            </button>
          </div>
        }
      >
        <div className="space-y-3">
          <Input
            id="publish-title"
            label="Título da experiência"
            value={draft.title}
            onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
            placeholder="Ex: Pôr do Sol na Praia do Dentista"
          />
          <Input
            id="publish-price"
            label="Preço por pessoa (R$)"
            type="number"
            min={1}
            value={draft.price}
            onChange={(event) => setDraft((current) => ({ ...current, price: event.target.value }))}
          />
          <Input
            id="publish-duration"
            label="Duração"
            value={draft.duration}
            onChange={(event) => setDraft((current) => ({ ...current, duration: event.target.value }))}
          />
          <p className={cn("flex items-center gap-1.5 text-body-sm text-deep-navy/60")}>
            <ShieldCheck className="h-4 w-4 text-mangrove-green" />
            Sua Cadastur está ativa: a publicação entra no ar após revisão rápida.
          </p>
        </div>
      </BottomSheet>
    </div>
  );
}
