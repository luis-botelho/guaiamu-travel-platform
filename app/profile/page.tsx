"use client";

import * as React from "react";
import Link from "next/link";
import {
  Anchor,
  Award,
  Bookmark,
  CheckCircle2,
  FileText,
  Lock,
  Luggage,
  MapPin,
  Package,
  Route,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CREATORS, EXPERIENCES, IMG, LOCAL_AUTHOR, PACKAGES, PLACES, POSTS, getCreator, getGuide } from "@/lib/data";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";
import { useApp } from "@/app/providers";
import type { Creator, Review } from "@/lib/types";
import { cn, formatBRL, formatNumber } from "@/lib/utils";

type HubId = "historias" | "avaliacoes" | "pacotes" | "salvos" | "roteiro" | "seguidos" | "sacola";

type CatalogItem = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
  kind: string;
  onMap: boolean;
};

const CATALOG: CatalogItem[] = [
  ...POSTS.map((post) => ({
    id: post.id,
    title: post.title,
    subtitle: `${post.authorName} · ${post.placeName}`,
    image: post.cover,
    href: `/post/${post.id}`,
    kind: "História",
    onMap: true,
  })),
  ...CREATORS.map((creator) => ({
    id: creator.id,
    title: creator.name,
    subtitle: `${creator.location} · ${creator.kind}`,
    image: creator.avatar,
    href: creatorHref(creator),
    kind: "Criador",
    onMap: true,
  })),
  ...PACKAGES.map((pkg) => ({
    id: pkg.id,
    title: pkg.title,
    subtitle: `Pacote · ${formatBRL(pkg.price)}`,
    image: pkg.image,
    href: `/packages#${pkg.id}`,
    kind: "Pacote",
    onMap: true,
  })),
  ...EXPERIENCES.map((experience) => ({
    id: experience.id,
    title: experience.title,
    subtitle: `${experience.location} · ${experience.duration}`,
    image: experience.image,
    href: `/experience/${experience.id}`,
    kind: "Passeio",
    onMap: true,
  })),
  ...PLACES.map((place) => ({
    id: place.id,
    title: place.name,
    subtitle: place.subtitle,
    image: place.image,
    href: `/map?place=${encodeURIComponent(place.id)}`,
    kind: "Lugar",
    onMap: true,
  })),
];

function creatorHref(creator: Creator): string {
  return creator.kind === "guia" && creator.guideId ? `/guide/${creator.guideId}` : `/business/${creator.id}`;
}

function resolveItem(id: string): CatalogItem {
  return (
    CATALOG.find((item) => item.id === id) ?? {
      id,
      title: id,
      subtitle: "Item registrado nesta sessão local",
      image: IMG.routeMap,
      href: "/map",
      kind: "Item local",
      onMap: false,
    }
  );
}

function reviewDestination(review: Review): { label: string; href: string } {
  if (review.targetType === "guia") {
    const guide = getGuide(review.targetId);
    if (guide) return { label: guide.name, href: `/guide/${guide.id}` };
    const creator = getCreator(review.targetId) ?? CREATORS.find((item) => item.guideId === review.targetId);
    if (creator) return { label: creator.name, href: creatorHref(creator) };
  }
  if (review.targetType === "estabelecimento") {
    const creator = getCreator(review.targetId);
    if (creator && creator.kind !== "guia") return { label: creator.name, href: `/business/${creator.id}` };
  }
  if (review.targetType === "pacote") {
    const pkg = PACKAGES.find((item) => item.id === review.targetId);
    if (pkg) return { label: pkg.title, href: `/packages#${pkg.id}` };
  }
  if (review.targetType === "experiencia") {
    const experience = EXPERIENCES.find((item) => item.id === review.targetId);
    if (experience) return { label: experience.title, href: `/experience/${experience.id}` };
  }
  const fallback = resolveItem(review.targetId);
  return {
    label: fallback.title,
    href: fallback.onMap ? `/map#${encodeURIComponent(review.targetId)}` : "/map",
  };
}

function RatingStars({ value }: { value: number }) {
  return (
    <span
      role="img"
      className="flex items-center gap-0.5 text-coral-ink"
      aria-label={`${String(value).replace(".", ",")} de 5 estrelas`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn("h-3.5 w-3.5", index < Math.round(value) ? "fill-current" : "text-deep-navy/65")}
        />
      ))}
    </span>
  );
}

function LocalBadge() {
  return (
    <span className="inline-block rounded-full bg-coastal-mist px-2 py-0.5 text-label-sm text-deep-navy/65">
      Só neste dispositivo
    </span>
  );
}

function EmptyState({
  icon: Icon,
  title,
  text,
  href,
  cta,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="rounded-card border border-dashed border-guaiamu-blue/30 bg-primary-soft/40 p-5 text-center">
      <Icon className="mx-auto h-7 w-7 text-guaiamu-blue" aria-hidden="true" />
      <p className="mt-2 font-display text-headline-sm font-bold text-deep-navy">{title}</p>
      <p className="mt-1 text-body-sm text-deep-navy/65">{text}</p>
      <Link href={href} className="guaiamu-primary mt-4 inline-flex h-10 items-center px-4 text-label-md">
        {cta}
      </Link>
    </div>
  );
}

function ItemRow({ item }: { item: CatalogItem }) {
  return (
    <article className="flex gap-3 rounded-2xl bg-white p-3 shadow-card ring-1 ring-deep-navy/5">
      <Link
        href={item.href}
        aria-label={`Abrir ${item.title}`}
        className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-coastal-mist"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt="" className="h-full w-full object-cover" loading="lazy" />
      </Link>
      <div className="min-w-0 flex-1">
        <span className="font-display text-label-sm font-bold uppercase tracking-wide text-guaiamu-blue">{item.kind}</span>
        <Link
          href={item.href}
          className="mt-0.5 block truncate font-display text-label-lg font-bold text-deep-navy hover:underline"
        >
          {item.title}
        </Link>
        <p className="truncate text-label-sm text-deep-navy/65">{item.subtitle}</p>
        {item.onMap ? (
          <Link
            href={`/map?place=${encodeURIComponent(item.id)}`}
            className="mt-1 inline-flex items-center gap-1 font-display text-label-sm font-bold text-guaiamu-blue hover:underline"
          >
            <MapPin className="h-3 w-3" /> Ver figurinha no mapa
          </Link>
        ) : (
          <span className="mt-1 block">
            <LocalBadge />
          </span>
        )}
      </div>
    </article>
  );
}

export default function ProfilePage() {
  const { saved, trip, following, cart, myPosts, myReviews, myPackages } = useApp();
  const [section, setSection] = React.useState<HubId>("historias");

  const hubItems: Array<{ id: HubId; label: string; count: number; icon: LucideIcon }> = [
    { id: "historias", label: "Histórias", count: myPosts.length, icon: FileText },
    { id: "avaliacoes", label: "Avaliações", count: myReviews.length, icon: Star },
    { id: "pacotes", label: "Pacotes", count: myPackages.length, icon: Package },
    { id: "salvos", label: "Salvos", count: saved.length, icon: Bookmark },
    { id: "roteiro", label: "Roteiro", count: trip.length, icon: Route },
    { id: "seguidos", label: "Seguidos", count: following.length, icon: Users },
    { id: "sacola", label: "Sacola", count: cart.length, icon: Luggage },
  ];

  const metrics = hubItems.slice(0, 4);
  const achievements = [
    { title: "Primeira história", detail: "Publicou uma história nesta sessão", unlocked: myPosts.length > 0 },
    { title: "Olho crítico", detail: "Deixou uma avaliação nesta sessão", unlocked: myReviews.length > 0 },
    { title: "Curador da baía", detail: "Salvou 3 lugares no Guaiamu", unlocked: saved.length >= 3 },
    { title: "Planejador", detail: "Montou 3 paradas no roteiro", unlocked: trip.length >= 3 },
  ];
  const unlockedAchievements = achievements.filter((item) => item.unlocked).length;

  function renderPanel(): React.ReactNode {
    if (section === "historias") {
      if (myPosts.length === 0) {
        return (
          <EmptyState
            icon={FileText}
            title="Nenhuma história nesta sessão"
            text="Publique uma história na comunidade e ela aparece aqui com caminho de volta ao mapa."
            href="/community"
            cta="Ir para a comunidade"
          />
        );
      }
      return (
        <div className="space-y-3">
          {myPosts.map((post) => {
            const isLocalOrigin = post.authorId === LOCAL_AUTHOR.id || post.id.startsWith("post-");
            const href = `/post/${encodeURIComponent(post.id)}`;
            return (
              <article key={post.id} className="rounded-2xl bg-white p-3 shadow-card ring-1 ring-deep-navy/5">
                <div className="flex gap-3">
                  <Link href={href} className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-coastal-mist">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.cover} alt="" className="h-full w-full object-cover" loading="lazy" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <span className="font-display text-label-sm font-bold uppercase tracking-wide text-guaiamu-blue">
                      {isLocalOrigin ? "Rascunho local" : "História do catálogo"}
                    </span>
                    <Link
                      href={href}
                      className="mt-0.5 block font-display text-label-lg font-bold text-deep-navy hover:underline"
                    >
                      {post.title}
                    </Link>
                    <p className="line-clamp-2 text-body-sm text-deep-navy/65">{post.excerpt}</p>
                    <p className="mt-1 text-label-sm text-deep-navy/65">
                      {post.placeName} · {formatNumber(post.likes)} curtidas
                    </p>
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <Link href={href} className="font-display text-label-sm font-bold text-guaiamu-blue hover:underline">
                    Ler história
                  </Link>
                  <Link
                    href={`/map?place=${encodeURIComponent(post.id)}`}
                    className="inline-flex items-center gap-1 font-display text-label-sm font-bold text-guaiamu-blue hover:underline"
                  >
                    <MapPin className="h-3 w-3" /> Ver no mapa
                  </Link>
                  {isLocalOrigin ? <LocalBadge /> : null}
                </div>
              </article>
            );
          })}
        </div>
      );
    }

    if (section === "avaliacoes") {
      if (myReviews.length === 0) {
        return (
          <EmptyState
            icon={Star}
            title="Nenhuma avaliação nesta sessão"
            text="Avalie um passeio, guia ou lugar no mapa e sua nota aparece aqui."
            href="/map"
            cta="Explorar no mapa"
          />
        );
      }
      return (
        <div className="space-y-3">
          {myReviews.map((review) => {
            const destination = reviewDestination(review);
            return (
              <article key={review.id} className="rounded-2xl bg-white p-3 shadow-card ring-1 ring-deep-navy/5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-label-sm font-bold uppercase tracking-wide text-guaiamu-blue">
                    {review.targetType}
                  </span>
                  <RatingStars value={review.rating} />
                </div>
                <Link
                  href={destination.href}
                  className="mt-1 block font-display text-label-lg font-bold text-deep-navy hover:underline"
                >
                  {destination.label}
                </Link>
                <p className="mt-1 text-body-sm leading-snug text-deep-navy/70">“{review.text}”</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-label-sm text-deep-navy/65">
                  <span>
                    {review.date} · {formatNumber(review.helpful)} acharam útil
                  </span>
                  <Link href="/map" className="inline-flex items-center gap-1 font-bold text-guaiamu-blue hover:underline">
                    <MapPin className="h-3 w-3" /> Ver no mapa
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      );
    }

    if (section === "pacotes") {
      if (myPackages.length === 0) {
        return (
          <EmptyState
            icon={Package}
            title="Nenhum pacote nesta sessão"
            text="Os pacotes que você publicar ficam aqui; enquanto isso, explore a oferta dos guias."
            href="/packages"
            cta="Explorar pacotes"
          />
        );
      }
      return (
        <div className="space-y-3">
          {myPackages.map((pkg) => {
            const isLocalOrigin = pkg.creatorId === LOCAL_AUTHOR.id || pkg.id.startsWith("pkg-");
            const href = `/packages#${encodeURIComponent(pkg.id)}`;
            const creator = getCreator(pkg.creatorId) ?? CREATORS.find((item) => item.id === pkg.creatorId);
            return (
              <article key={pkg.id} className="rounded-2xl bg-white p-3 shadow-card ring-1 ring-deep-navy/5">
                <div className="flex gap-3">
                  <Link href={href} className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-coastal-mist">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={pkg.image} alt="" className="h-full w-full object-cover" loading="lazy" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <span className="font-display text-label-sm font-bold uppercase tracking-wide text-guaiamu-blue">
                      {isLocalOrigin ? "Publicado nesta sessão" : "Pacote do catálogo"}
                    </span>
                    <Link href={href} className="mt-0.5 block font-display text-label-lg font-bold text-deep-navy hover:underline">
                      {pkg.title}
                    </Link>
                    <p className="line-clamp-2 text-body-sm text-deep-navy/65">{pkg.summary}</p>
                    <p className="mt-1 text-label-sm text-deep-navy/65">
                      {formatBRL(pkg.price)} · {pkg.duration}
                      {creator ? ` · ${creator.name}` : ""}
                    </p>
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <Link href={href} className="font-display text-label-sm font-bold text-guaiamu-blue hover:underline">
                    Ver pacote
                  </Link>
                  <Link
                    href={`/map?place=${encodeURIComponent(pkg.id)}`}
                    className="inline-flex items-center gap-1 font-display text-label-sm font-bold text-guaiamu-blue hover:underline"
                  >
                    <MapPin className="h-3 w-3" /> Ver no mapa
                  </Link>
                  {isLocalOrigin ? <LocalBadge /> : null}
                </div>
              </article>
            );
          })}
        </div>
      );
    }

    if (section === "salvos" || section === "roteiro") {
      const ids = section === "salvos" ? saved : trip;
      if (ids.length === 0) {
        return (
          <EmptyState
            icon={section === "salvos" ? Bookmark : Route}
            title={section === "salvos" ? "Nenhum lugar salvo" : "Roteiro vazio"}
            text={
              section === "salvos"
                ? "Toque no marcador de um ponto no mapa para guardar suas próximas aventuras aqui."
                : "Monte seu roteiro no mapa ou adicione paradas na página do itinerário."
            }
            href={section === "salvos" ? "/map" : "/itinerary"}
            cta={section === "salvos" ? "Explorar o mapa" : "Montar roteiro"}
          />
        );
      }
      return (
        <div className="space-y-3">
          {ids.map((id) => (
            <ItemRow key={id} item={resolveItem(id)} />
          ))}
          <Link
            href={section === "salvos" ? "/map" : "/itinerary"}
            className="inline-flex items-center gap-1 font-display text-label-md font-bold text-guaiamu-blue hover:underline"
          >
            {section === "salvos" ? "Continuar explorando no mapa" : "Abrir roteiro completo"}
            <MapPin className="h-3.5 w-3.5" />
          </Link>
        </div>
      );
    }

    if (section === "seguidos") {
      if (following.length === 0) {
        return (
          <EmptyState
            icon={Users}
            title="Você ainda não segue ninguém"
            text="Siga guias e negócios da comunidade para acompanhar suas histórias por aqui."
            href="/community"
            cta="Conhecer criadores"
          />
        );
      }
      return (
        <div className="space-y-3">
          {following.map((id) => {
            const creator = getCreator(id) ?? CREATORS.find((item) => item.guideId === id);
            return (
              <ItemRow
                key={id}
                item={
                  creator
                    ? {
                        id: creator.id,
                        title: creator.name,
                        subtitle: `${creator.location} · ${creator.kind}`,
                        image: creator.avatar,
                        href: creatorHref(creator),
                        kind: "Criador seguido",
                        onMap: true,
                      }
                    : resolveItem(id)
                }
              />
            );
          })}
        </div>
      );
    }

    if (cart.length === 0) {
      return (
        <EmptyState
          icon={ShoppingBag}
          title="Sacola vazia"
          text="Reserve um pacote para comparar opções e conversar com o guia antes de decidir."
          href="/packages"
          cta="Ver pacotes"
        />
      );
    }
    return (
      <div className="space-y-3">
        {cart.map((id) => {
          const item = resolveItem(id);
          const pkg = PACKAGES.find((entry) => entry.id === id) ?? myPackages.find((entry) => entry.id === id);
          return (
            <ItemRow
              key={id}
              item={{
                ...item,
                subtitle: pkg ? `${item.subtitle} · ${formatBRL(pkg.price)}` : item.subtitle,
                kind: "Pacote na sacola",
              }}
            />
          );
        })}
        <Link href="/packages" className="inline-flex items-center gap-1 font-display text-label-md font-bold text-guaiamu-blue hover:underline">
          Continuar explorando pacotes <ShoppingBag className="h-3.5 w-3.5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-up pb-6">
      <div className="flex items-center justify-between px-4 pb-2 pt-4">
        <span className="guaiamu-kicker">Minha conta Guaiamu</span>
        <span className="rounded-full bg-coastal-mist px-3 py-1 font-display text-label-sm font-bold text-deep-navy/65">
          Demonstração local
        </span>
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
              Sessão local
            </span>
          </div>
        </div>
        <p className="relative mt-3 font-display text-label-md font-bold text-white/95">
          @marina.viaja · Perfil de demonstração neste navegador
        </p>
        <p className="relative mt-1 text-body-sm leading-snug text-white/85">
          Colecionando enseadas secretas e histórias de pescador. Tudo o que aparece abaixo vem da sua sessão local —
          nada é publicado ou enviado.
        </p>
      </section>

      <section className="px-4 pt-4">
        <div className="grid grid-cols-4 gap-2 rounded-card bg-white p-3 shadow-card ring-1 ring-deep-navy/5">
          {metrics.map((metric) => (
            <div key={metric.id} className="text-center">
              <span className="block font-display text-headline-sm font-extrabold text-deep-navy">
                {formatNumber(metric.count)}
              </span>
              <span className="block text-label-sm text-deep-navy/65">{metric.label}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-label-sm text-deep-navy/65">
          Contagens reais da sessão · salvo apenas neste navegador
        </p>
      </section>

      <section className="mt-5 px-4" aria-labelledby="hub-title">
        <span className="guaiamu-kicker">Seu espaço</span>
        <h2 id="hub-title" className="font-display text-headline-md font-bold text-deep-navy">
          Hub da sua sessão
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {hubItems.map((item) => {
            const Icon = item.icon;
            const selected = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                aria-pressed={selected}
                aria-controls="painel-hub"
                className={cn(
                  "flex min-h-[92px] flex-col items-start gap-1 rounded-2xl p-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-guaiamu-blue",
                  selected
                    ? "bg-guaiamu-blue text-white shadow-float"
                    : "bg-white text-deep-navy shadow-card ring-1 ring-deep-navy/5 hover:bg-coastal-mist",
                )}
              >
                <Icon className={cn("h-5 w-5", selected ? "text-white" : "text-guaiamu-blue")} aria-hidden="true" />
                <span className="font-display text-headline-sm font-extrabold">{formatNumber(item.count)}</span>
                <span className="text-label-sm opacity-75">{item.label}</span>
              </button>
            );
          })}
        </div>

        <section id="painel-hub" role="region" aria-label={`Conteúdo: ${hubItems.find((item) => item.id === section)?.label}`} className="mt-4">
          <div className="mb-3 flex items-end justify-between gap-2">
            <h3 className="font-display text-headline-sm font-bold text-deep-navy">
              {hubItems.find((item) => item.id === section)?.label}
            </h3>
            <span className="text-label-sm text-deep-navy/65">
              {formatNumber(hubItems.find((item) => item.id === section)?.count ?? 0)} nesta sessão
            </span>
          </div>
          {renderPanel()}
        </section>
      </section>

      <section className="mx-4 mt-5 rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
            <Award className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-headline-sm font-bold text-deep-navy">Conquistas da sessão</h2>
            <p className="text-body-sm text-deep-navy/65">Desbloqueadas com o que você faz neste navegador</p>
          </div>
          <span className="font-display text-headline-sm font-extrabold text-guaiamu-blue">
            {unlockedAchievements}/{achievements.length}
          </span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-coastal-line">
          <div
            className="h-full rounded-full bg-coastal-gradient"
            style={{ width: `${(unlockedAchievements / achievements.length) * 100}%` }}
          />
        </div>
        <div className="mt-3 space-y-2">
          {achievements.map((achievement) => (
            <div
              key={achievement.title}
              className="flex items-center gap-3 rounded-2xl bg-coastal-mist p-2.5"
            >
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white shadow-sm",
                  achievement.unlocked ? "text-green-ink" : "text-deep-navy/65",
                )}
              >
                {achievement.unlocked ? <CheckCircle2 className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-label-lg font-bold text-deep-navy">{achievement.title}</p>
                <p className="truncate text-label-sm text-deep-navy/65">{achievement.detail}</p>
              </div>
              <span
                className={cn(
                  "shrink-0 font-display text-label-sm font-bold",
                  achievement.unlocked ? "text-green-ink" : "text-deep-navy/65",
                )}
              >
                {achievement.unlocked ? "Desbloqueada" : "Bloqueada"}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-4 mt-4 flex items-center gap-3 rounded-card bg-warm-sand p-3 ring-1 ring-coral/15">
        <span className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white/70">
          <GuaiamuMascot pose="celebrating" size={64} label="Guaiamu companheiro de viagem" />
        </span>
        <div className="min-w-0 flex-1">
          <span className="flex items-center gap-1 font-display text-label-sm font-bold uppercase tracking-wide text-coral-ink">
            <Sparkles className="h-3.5 w-3.5" />
            Dica do Guaiamu
          </span>
          <p className="mt-1 text-body-sm leading-snug text-deep-navy/80">
            Você tem <strong className="font-display font-extrabold">{formatNumber(trip.length)} paradas</strong> no
            roteiro, {formatNumber(saved.length)} lugares salvos e {formatNumber(myPosts.length)} histórias nesta
            sessão. Que tal descobrir mais no mapa?
          </p>
          <Link href="/map" className="mt-1.5 inline-flex items-center gap-1 font-display text-label-md font-bold text-guaiamu-blue">
            Explorar mapa
            <Sparkles className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
