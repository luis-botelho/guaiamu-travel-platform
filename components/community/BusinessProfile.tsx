"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Heart,
  MapPin,
  MessageCircle,
  Sparkles,
  Star,
} from "lucide-react";
import { useApp } from "@/app/providers";
import { PACKAGES, POSTS, getAchievementsFor, getReviewsFor } from "@/lib/data";
import type { Creator } from "@/lib/types";
import { MapStickerIcon } from "@/components/map/MapStickerIcon";
import { PostCard } from "@/components/community/PostCard";
import { ReviewForm } from "@/components/community/ReviewForm";
import { Stars } from "@/components/community/Stars";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "historias", label: "Histórias" },
  { id: "servicos", label: "Serviços" },
  { id: "avaliacoes", label: "Avaliações" },
] as const;

export function BusinessProfile({ creator }: { creator: Creator }) {
  const { following, toggleFollow, myReviews, showToast } = useApp();
  const [tab, setTab] = React.useState<(typeof TABS)[number]["id"]>("historias");
  const [reviewOpen, setReviewOpen] = React.useState(false);
  const posts = POSTS.filter((post) => post.authorId === creator.id);
  const packages = PACKAGES.filter((item) => item.creatorId === creator.id);
  const reviews = [...getReviewsFor(creator.id), ...myReviews.filter((review) => review.targetId === creator.id)];
  const achievements = getAchievementsFor(creator.id);
  const isFollowing = following.includes(creator.id);

  return (
    <div className="pb-8">
      <div className="relative h-44 md:h-64">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={creator.cover} alt={creator.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/70 to-transparent" />
        <Link href={`/map?place=${encodeURIComponent(creator.id)}`} className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-2 font-display text-label-sm font-bold text-guaiamu-blue backdrop-blur-sm">
          <Compass className="mr-1 inline h-3.5 w-3.5" /> Ver no mapa
        </Link>
      </div>

      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="-mt-10 flex items-end gap-3">
          <div className="rounded-full bg-white p-1 shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={creator.avatar} alt={creator.name} className="h-20 w-20 rounded-full object-cover md:h-24 md:w-24" />
          </div>
          <div className="min-w-0 flex-1 pb-1">
            <div className="flex items-center gap-1.5">
              <h1 className="truncate font-display text-headline-sm font-extrabold text-deep-navy md:text-headline-md">{creator.name}</h1>
              <span className="shrink-0 rounded-full bg-coastal-mist px-2 py-0.5 text-label-sm font-bold text-deep-navy/70">exemplo</span>
            </div>
            <p className="truncate text-body-sm text-deep-navy/65">{creator.handle}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button size="sm" variant={isFollowing ? "soft" : "secondary"} onClick={() => toggleFollow(creator.id)}>
            <Heart className="h-4 w-4" fill={isFollowing ? "currentColor" : "none"} /> {isFollowing ? "Seguindo" : "Seguir"}
          </Button>
          <Link href="/messages" className="guaiamu-primary !h-11 !px-4 !text-label-md">
            <MessageCircle className="h-4 w-4" /> Conversar (exemplo)
          </Link>
          <Link href={`/map?place=${encodeURIComponent(creator.id)}`} className="guaiamu-secondary !h-11 !px-4 !text-label-md">
            <MapPin className="h-4 w-4" /> Figurinha no mapa
          </Link>
          <Button size="sm" variant="ghost" onClick={() => setReviewOpen(true)}>
            <Star className="h-4 w-4" /> Avaliar
          </Button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="font-display text-label-lg font-bold uppercase tracking-wide text-guaiamu-blue">{creator.kind}</p>
            <p className="mt-1 text-body-md leading-relaxed text-deep-navy/75">{creator.bio}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {creator.badges.map((badge) => (
                <span key={badge} className="guaiamu-chip border border-mangrove-green/25 bg-secondary-container text-on-secondary-container">
                  <Sparkles className="h-3.5 w-3.5" /> {badge}
                </span>
              ))}
            </div>

            <div className="mt-5 flex gap-2 border-b border-coastal-line">
              {TABS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "border-b-2 px-3 py-2 font-display text-label-md font-bold transition",
                    tab === item.id ? "border-guaiamu-blue text-guaiamu-blue" : "border-transparent text-deep-navy/65 hover:text-deep-navy",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-4">
              {tab === "historias" ? (
                posts.length > 0 ? (
                  <div className="grid gap-4 md:grid-cols-2">
                    {posts.map((post) => <PostCard key={post.id} post={post} />)}
                  </div>
                ) : (
                  <p className="rounded-card bg-coastal-mist p-4 text-body-sm text-deep-navy/65">Este perfil ainda não publicou histórias. Volte em breve.</p>
                )
              ) : null}

              {tab === "servicos" ? (
                packages.length > 0 ? (
                  <div className="space-y-3">
                    {packages.map((item) => (
                      <article key={item.id} id={item.id} className="flex gap-3 rounded-card bg-white p-3 shadow-sm ring-1 ring-deep-navy/5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image} alt={item.title} className="h-24 w-24 shrink-0 rounded-xl object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-label-lg font-bold text-deep-navy">{item.title}</p>
                          <p className="mt-1 line-clamp-2 text-body-sm text-deep-navy/65">{item.summary}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <strong className="font-display text-label-lg text-guaiamu-blue">R$ {item.price.toFixed(2).replace(".", ",")}</strong>
                            <Stars value={item.rating} size={12} showValue />
                            <Button size="sm" className="ml-auto" onClick={() => showToast("Exemplo: interesse registrado nesta vitrine — nenhuma reserva real foi feita.")}>
                              Ver serviço <ArrowRight className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="rounded-card bg-coastal-mist p-4 text-body-sm text-deep-navy/65">Nenhum serviço cadastrado ainda.</p>
                )
              ) : null}

              {tab === "avaliacoes" ? (
                <div className="space-y-3">
                  <div className="rounded-card bg-warm-sand p-4">
                    <Stars value={creator.rating} size={18} showValue />
                    <p className="mt-1 text-label-sm text-deep-navy/65">{creator.reviews + reviews.length} avaliações de exemplo no Guaiamu</p>
                  </div>
                  {reviews.map((review) => (
                    <article key={review.id} className="rounded-card bg-white p-4 shadow-sm ring-1 ring-deep-navy/5">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-label-md font-bold text-deep-navy">{review.author}</span>
                        <span className="text-label-sm text-deep-navy/65">· exemplo</span>
                        <Stars value={review.rating} size={12} className="ml-auto" />
                      </div>
                      <p className="mt-2 text-body-sm text-deep-navy/75">{review.text}</p>
                      {review.response ? <p className="mt-2 rounded-xl bg-primary-soft p-2 text-label-sm text-deep-navy/70"><strong>Resposta:</strong> {review.response.text}</p> : null}
                    </article>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <aside className="space-y-4 md:col-span-4">
            <div className="sticky top-24 space-y-4">
              <div className="rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
                <span className="guaiamu-kicker">Nota de exemplo</span>
                <div className="mt-2 flex items-end gap-2">
                  <strong className="font-display text-headline-md font-extrabold text-deep-navy">{creator.rating.toFixed(1)}</strong>
                  <Stars value={creator.rating} size={14} />
                </div>
                <p className="mt-1 text-label-sm text-deep-navy/65">{creator.reviews} avaliações de exemplo</p>
                <p className="mt-3 flex items-center gap-1.5 text-body-sm text-deep-navy/65"><MapPin className="h-4 w-4 text-guaiamu-blue" /> {creator.location}</p>
                <p className="mt-2 flex items-center gap-1.5 text-body-sm text-deep-navy/65"><Compass className="h-4 w-4 text-green-ink" /> Parte do mapa vivo Guaiamu</p>
              </div>

              {achievements.length > 0 ? (
                <div className="rounded-card bg-warm-sand p-4">
                  <span className="guaiamu-kicker">Títulos curiosos</span>
                  {achievements.map((achievement) => (
                    <div key={achievement.id} className="mt-3 flex items-start gap-2">
                      <MapStickerIcon sticker="tesouro" size={34} label={achievement.title} />
                      <div>
                        <p className="font-display text-label-md font-bold text-deep-navy">{achievement.title}</p>
                        <p className="text-label-sm text-deep-navy/65">{achievement.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="rounded-card bg-primary-soft p-4">
                <span className="guaiamu-kicker">Dica do Guaiamu</span>
                <p className="mt-2 text-body-sm text-deep-navy/70">Pergunte sobre o melhor horário de maré antes de escolher um passeio nesta vitrine. Aqui a conversa faz parte da demonstração.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <ReviewForm open={reviewOpen} onClose={() => setReviewOpen(false)} targetId={creator.id} targetType={creator.kind === "guia" ? "guia" : "estabelecimento"} targetName={creator.name} />
    </div>
  );
}
