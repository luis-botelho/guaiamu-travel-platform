"use client";

import * as React from "react";
import Link from "next/link";
import {
  Anchor,
  Award,
  Bookmark,
  Camera,
  CheckCircle2,
  Heart,
  Lock,
  MessageCircle,
  Pencil,
  QrCode,
  Settings,
  Share2,
  Sparkles,
  Star,
} from "lucide-react";
import { EXPERIENCES, IMG, SOCIAL_POSTS } from "@/lib/data";
import { useApp } from "@/app/providers";
import { cn, formatNumber } from "@/lib/utils";

type Tab = "diario" | "salvos" | "roteiros";

const METRICS = [
  { value: "14", label: "Praias" },
  { value: "6", label: "Passeios" },
  { value: "420", label: "Seguidores" },
  { value: "285", label: "Seguindo" },
] as const;

const ACHIEVEMENTS = [
  { title: "Explorador de Ilhas", detail: "Visitou mais de 5 ilhas em Angra", unlocked: true },
  { title: "Amante do Oceano", detail: "Snorkel na Lagoa Azul e Ilhas Botinas", unlocked: true },
  { title: "Navegador Caiçara", detail: "Completou travessia marítima completa", unlocked: true },
  { title: "Planejador Nato", detail: "Criou 3 roteiros no aplicativo", unlocked: true },
] as const;

const COLLECTIONS = [
  { title: "Lopes Mendes", image: IMG.lopesMendes, likes: 84 },
  { title: "Lagoa Azul", image: IMG.lagoaAzul, likes: 128 },
  { title: "Dentista", image: IMG.dentista, likes: 95 },
  { title: "Saco do Céu", image: IMG.sacoDoCeu, likes: 210 },
] as const;

const JOURNAL = [
  { title: "Lopes Mendes", image: IMG.lopesMendesAerial, likes: 76, place: "Ilha Grande" },
  { title: "Ilhas Botinas", image: IMG.botinasFeed, likes: 154, place: "Angra dos Reis" },
  { title: "Pôr do Sol no Dentista", image: IMG.dentistaSunset, likes: 210, place: "Ilha da Gipóia" },
  { title: "Saco do Céu", image: IMG.sacoDoCeu, likes: 128, place: "Ilha Grande" },
  { title: "Mar de Espelho", image: IMG.enseadaPalmas, likes: 95, place: "Enseada de Palmas" },
  { title: "Peixe na Telha", image: IMG.fishTelha, likes: 84, place: "Flutuante do Céu" },
] as const;

function Stars() {
  return (
    <span className="flex items-center gap-0.5 text-coral" aria-label="5 de 5 estrelas">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className="h-3.5 w-3.5 fill-current" />
      ))}
    </span>
  );
}

export default function ProfilePage() {
  const [tab, setTab] = React.useState<Tab>("diario");
  const { saved, toggleSave, isSaved, showToast } = useApp();
  const savedExperiences = EXPERIENCES.filter((experience) => isSaved(experience.id));
  const journalPosts = SOCIAL_POSTS.filter((post) => post.id === "post-lopes" || post.id === "post-renan");

  const tabs: Array<{ id: Tab; label: string }> = [
    { id: "diario", label: "Diário" },
    { id: "salvos", label: `Salvos (${saved.length || 18})` },
    { id: "roteiros", label: "Roteiros" },
  ];

  return (
    <div className="animate-fade-up pb-6">
      <div className="flex items-center justify-between px-4 pb-2 pt-4">
        <span className="guaiamu-kicker">Minha conta Guaiamu</span>
        <div className="flex items-center gap-1.5">
          <button
            aria-label="Compartilhar perfil"
            onClick={() => showToast("Link do perfil pronto para compartilhar!")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-coastal-mist text-deep-navy transition hover:bg-primary-soft"
          >
            <Share2 className="h-4 w-4" />
          </button>
          <button
            aria-label="Configurações"
            onClick={() => showToast("Ajustes de privacidade em breve.")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-coastal-mist text-deep-navy transition hover:bg-primary-soft"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>

      <section className="relative overflow-hidden bg-coastal-gradient px-4 pb-5 pt-2">
        <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/15" />
        <div className="pointer-events-none absolute -bottom-12 left-6 h-28 w-28 rounded-full bg-deep-navy/10" />
        <div className="relative flex items-center gap-4">
          <span className="h-20 w-20 shrink-0 overflow-hidden rounded-full bg-white ring-4 ring-white/60 shadow-float">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.travelerMarina} alt="Marina Silva" className="h-full w-full object-cover" />
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-headline-md font-extrabold text-white">Marina Silva</h1>
            <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 font-display text-label-sm font-bold text-white backdrop-blur-md">
              <Anchor className="h-3.5 w-3.5" />
              Navegadora Nível 4
            </span>
          </div>
        </div>
        <p className="relative mt-3 font-display text-label-md font-bold text-white/95">
          @marina.viaja • Apaixonada pela Baía de Ilha Grande &amp; Angra
        </p>
        <p className="relative mt-1 text-body-sm leading-snug text-white/85">
          Bióloga &amp; fotógrafa amadora de finais de semana. Colecionando enseadas secretas, águas transparentes e
          histórias de pescador desde 2021 🌊🦀
        </p>
      </section>

      <section className="px-4 pt-4">
        <div className="grid grid-cols-4 gap-2 rounded-card bg-white p-3 shadow-card ring-1 ring-deep-navy/5">
          {METRICS.map((metric) => (
            <div key={metric.label} className="text-center">
              <span className="block font-display text-headline-sm font-extrabold text-deep-navy">{metric.value}</span>
              <span className="block text-label-sm text-deep-navy/55">{metric.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            onClick={() => showToast("Edição do perfil disponível em breve.")}
            className="guaiamu-secondary h-11 text-label-md"
          >
            <Pencil className="h-4 w-4" />
            Editar Perfil
          </button>
          <button
            onClick={() => showToast("Passaporte Caiçara desbloqueado na 5ª conquista!")}
            className="guaiamu-primary h-11 text-label-md"
          >
            <QrCode className="h-4 w-4" />
            Passaporte Caiçara
          </button>
        </div>
      </section>

      <section className="mx-4 mt-5 rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
            <Award className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-headline-sm font-bold text-deep-navy">Conquistas do Guaiamu</h2>
            <p className="text-body-sm text-deep-navy/55">Seu progresso explorando a Costa Verde</p>
          </div>
          <span className="font-display text-headline-sm font-extrabold text-guaiamu-blue">5/8</span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-coastal-line">
          <div className="h-full rounded-full bg-coastal-gradient" style={{ width: "62.5%" }} />
        </div>
        <div className="mt-3 space-y-2">
          {ACHIEVEMENTS.map((achievement) => (
            <div key={achievement.title} className="flex items-center gap-3 rounded-2xl bg-coastal-mist p-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-mangrove-green shadow-sm">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-label-lg font-bold text-deep-navy">{achievement.title}</p>
                <p className="truncate text-label-sm text-deep-navy/55">{achievement.detail}</p>
              </div>
              <span className="shrink-0 font-display text-label-sm font-bold text-mangrove-green">Desbloqueado</span>
            </div>
          ))}
          <div className="flex items-center gap-3 rounded-2xl border border-dashed border-deep-navy/15 bg-white p-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-coastal-line text-deep-navy/50">
              <Lock className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-label-lg font-bold text-deep-navy/60">Lobo do Mar</p>
              <p className="truncate text-label-sm text-deep-navy/50">Faça um passeio privativo de veleiro</p>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-coastal-line">
                <div className="h-full rounded-full bg-coral" style={{ width: "70%" }} />
              </div>
            </div>
            <span className="shrink-0 font-display text-label-sm font-bold text-coral">70% Concluído</span>
          </div>
        </div>
      </section>

      <section className="mt-5">
        <div className="flex items-end justify-between px-4">
          <div>
            <span className="guaiamu-kicker">Seus lugares</span>
            <h2 className="font-display text-headline-md font-bold text-deep-navy">Coleções em Destaque</h2>
          </div>
          <button
            onClick={() => showToast("Nova coleção criada!")}
            className="font-display text-label-md font-bold text-guaiamu-blue"
          >
            + Nova
          </button>
        </div>
        <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-4 pb-1">
          {COLLECTIONS.map((collection) => (
            <button
              key={collection.title}
              onClick={() => showToast(`Coleção ${collection.title} aberta.`)}
              className="relative h-28 w-36 shrink-0 overflow-hidden rounded-2xl bg-coastal-mist text-left shadow-card ring-1 ring-deep-navy/5 transition active:scale-[0.98]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={collection.image} alt={collection.title} className="h-full w-full object-cover" loading="lazy" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-deep-navy/80 to-transparent px-3 pb-2 pt-8">
                <span className="font-display text-label-md font-bold text-white">{collection.title}</span>
                <span className="flex items-center gap-1 text-label-sm font-bold text-white">
                  <Heart className="h-3 w-3 fill-current" />
                  {collection.likes}
                </span>
              </span>
            </button>
          ))}
          <button
            onClick={() => showToast("Crie sua próxima coleção de enseadas!")}
            className="flex h-28 w-24 shrink-0 flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-guaiamu-blue/40 bg-primary-soft/40 font-display text-label-md font-bold text-guaiamu-blue"
          >
            <Sparkles className="h-5 w-5" />
            Nova
          </button>
        </div>
      </section>

      <div className="mt-5 flex gap-1 border-b border-coastal-line px-4" role="tablist" aria-label="Seções do perfil">
        {tabs.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={cn(
              "relative flex-1 pb-3 font-display text-label-md font-bold transition-colors",
              tab === item.id ? "text-guaiamu-blue" : "text-deep-navy/45 hover:text-deep-navy/70",
            )}
          >
            {item.label}
            {tab === item.id ? <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-guaiamu-blue" /> : null}
          </button>
        ))}
      </div>

      <section className="px-4 pt-4" role="tabpanel">
        {tab === "diario" ? (
          <div>
            <div className="grid grid-cols-3 gap-2">
              {JOURNAL.map((photo) => (
                <button
                  key={photo.title}
                  onClick={() => showToast(`${photo.title} · ${photo.place}`)}
                  className="relative aspect-square overflow-hidden rounded-xl bg-coastal-mist transition active:scale-95"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.image} alt={photo.title} className="h-full w-full object-cover" loading="lazy" />
                  <span className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-gradient-to-t from-deep-navy/85 to-transparent px-2 pb-1.5 pt-6 text-label-sm font-bold text-white">
                    <Heart className="h-3 w-3 fill-current" />
                    {formatNumber(photo.likes)}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-4 space-y-3">
              {journalPosts.map((post) => (
                <div key={post.id} className="flex gap-3 rounded-2xl bg-white p-3 shadow-card ring-1 ring-deep-navy/5">
                  <span className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-coastal-mist">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.image} alt={post.place} className="h-full w-full object-cover" loading="lazy" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-label-lg font-bold text-deep-navy">{post.place}</p>
                    <p className="line-clamp-2 text-body-sm text-deep-navy/60">{post.caption}</p>
                    <span className="mt-1 flex items-center gap-1 text-label-sm text-coral">
                      <Heart className="h-3 w-3 fill-current" />
                      {formatNumber(post.likes)}
                      <MessageCircle className="ml-2 h-3 w-3" />
                      {post.comments}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {tab === "salvos" ? (
          <div className="space-y-3">
            {savedExperiences.length === 0 ? (
              <div className="rounded-card border border-dashed border-guaiamu-blue/30 bg-primary-soft/40 p-5 text-center">
                <Bookmark className="mx-auto h-7 w-7 text-guaiamu-blue" />
                <p className="mt-2 font-display text-headline-sm font-bold text-deep-navy">
                  Sua lista de salvos está pronta
                </p>
                <p className="mt-1 text-body-sm text-deep-navy/60">
                  Toque no coração dos passeios para guardar suas próximas aventuras aqui.
                </p>
                <Link href="/" className="guaiamu-primary mt-4 h-10 px-4 text-label-md">
                  Explorar passeios
                </Link>
              </div>
            ) : (
              savedExperiences.map((experience) => (
                <div key={experience.id} className="flex gap-3 rounded-2xl bg-white p-3 shadow-card ring-1 ring-deep-navy/5">
                  <Link href={`/experience/${experience.id}`} className="h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={experience.image} alt={experience.title} className="h-full w-full object-cover" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 font-display text-label-lg font-bold text-deep-navy">{experience.title}</p>
                    <p className="text-label-sm text-deep-navy/55">{experience.location}</p>
                  </div>
                  <button
                    aria-label="Remover dos salvos"
                    onClick={() => toggleSave(experience.id)}
                    className="self-start text-guaiamu-blue"
                  >
                    <Bookmark className="h-5 w-5 fill-current" />
                  </button>
                </div>
              ))
            )}
            <p className="text-center text-label-sm text-deep-navy/45">
              18 itens salvos no total, incluindo praias e guias.
            </p>
          </div>
        ) : null}

        {tab === "roteiros" ? (
          <div className="space-y-3">
            {EXPERIENCES.slice(0, 4).map((experience) => (
              <Link
                key={experience.id}
                href={`/experience/${experience.id}`}
                className="flex gap-3 rounded-2xl bg-white p-3 shadow-card ring-1 ring-deep-navy/5 transition hover:bg-coastal-mist"
              >
                <span className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-coastal-mist">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={experience.image} alt={experience.title} className="h-full w-full object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-label-lg font-bold text-deep-navy">{experience.title}</span>
                  <span className="mt-0.5 block text-label-sm text-deep-navy/55">
                    {experience.duration} · {experience.location}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1 font-display text-label-sm font-bold text-guaiamu-blue">
                    <Camera className="h-3 w-3" />
                    Ver roteiro completo
                  </span>
                </span>
              </Link>
            ))}
          </div>
        ) : null}
      </section>

      <section className="mx-4 mt-6 rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="guaiamu-kicker">Avaliações da viajante</span>
            <h2 className="font-display text-headline-md font-bold text-deep-navy">Dicas &amp; Avaliações da Marina</h2>
          </div>
          <button
            onClick={() => showToast("Todas as 6 avaliações serão exibidas em breve.")}
            className="shrink-0 font-display text-label-md font-bold text-guaiamu-blue"
          >
            Ver todas (6)
          </button>
        </div>
        <div className="mt-3 space-y-3">
          <div className="rounded-2xl bg-coastal-mist p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-label-md font-bold text-guaiamu-blue">Passeio de Lancha</span>
              <Stars />
            </div>
            <p className="mt-1 font-display text-label-lg font-bold text-deep-navy">
              Lancha Guaiamu Blue — Capitão Renan
            </p>
            <p className="mt-1 text-body-sm text-deep-navy/70">
              “Melhor marinheiro de Angra! Respeita a vida marinha, levou a gente em enseadas sem multidão e ainda
              preparou um ceviche a bordo.”
            </p>
            <p className="mt-2 flex items-center gap-1 text-label-sm text-mangrove-green">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Verificado após expedição · Out 2024
            </p>
          </div>
          <div className="rounded-2xl bg-coastal-mist p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-label-md font-bold text-guaiamu-blue">Gastronomia Caiçara</span>
              <Stars />
            </div>
            <p className="mt-1 font-display text-label-lg font-bold text-deep-navy">
              Restaurante Flutuante do Céu
            </p>
            <p className="mt-1 text-body-sm text-deep-navy/70">
              “Peixe na telha inesquecível após 4 horas de navegação. Vale a parada com o bote no trapiche flutuante ao
              cair da tarde.”
            </p>
            <p className="mt-2 flex items-center gap-1 text-label-sm text-mangrove-green">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Verificado após expedição · Set 2024
            </p>
          </div>
        </div>
      </section>

      <section className="mx-4 mt-4 flex items-center gap-3 rounded-card bg-warm-sand p-3 ring-1 ring-coral/15">
        <span className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white/70">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG.mascot} alt="Guaiamu companheiro de viagem" className="h-full w-full object-cover" />
        </span>
        <div className="min-w-0 flex-1">
          <span className="flex items-center gap-1 font-display text-label-sm font-bold uppercase tracking-wide text-coral">
            <Sparkles className="h-3.5 w-3.5" />
            Dica do Guaiamu
          </span>
          <p className="mt-1 text-body-sm leading-snug text-deep-navy/80">
            Marina, você já explorou <strong className="font-display font-extrabold">65% das enseadas</strong> de Ilha
            Grande! Que tal agendar a Fenda da Gipóia?
          </p>
          <Link
            href="/experience/expedicao-ilhas-secretas"
            className="mt-1.5 inline-flex items-center gap-1 font-display text-label-md font-bold text-guaiamu-blue"
          >
            Descobrir novidades
            <Sparkles className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
