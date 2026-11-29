"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CalendarDays,
  Compass,
  Heart,
  MapPin,
  MessageCircle,
  Share2,
  Star,
} from "lucide-react";
import { useApp } from "@/app/providers";
import { LOCAL_AUTHOR, PACKAGES, POSTS, getCreator, getReviewsFor } from "@/lib/data";
import { buildShareUrl } from "@/lib/share";
import type { CommunityPost } from "@/lib/types";
import { MapStickerIcon } from "@/components/map/MapStickerIcon";
import { Stars } from "@/components/community/Stars";
import { ReviewForm } from "@/components/community/ReviewForm";
import { ShareSheet } from "@/components/social/ShareSheet";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function PostArticle({ post }: { post: CommunityPost }) {
  const { likedPosts, toggleLikePost, following, toggleFollow, isSaved, toggleSave, myReviews, showToast } = useApp();
  const [reviewOpen, setReviewOpen] = React.useState(false);
  const [shareOpen, setShareOpen] = React.useState(false);
  const liked = likedPosts.includes(post.id);
  // A autoria local vem da origem do registro: nunca herdar avatar, nota ou perfil de guia.
  const catalogCreator = getCreator(post.authorId);
  const isLocalPost = post.authorId === LOCAL_AUTHOR.id || !catalogCreator;
  const creator = isLocalPost ? undefined : catalogCreator;
  const authorName = isLocalPost ? LOCAL_AUTHOR.name : creator?.name ?? post.authorName ?? "Autor de exemplo";
  const authorAvatar = isLocalPost ? LOCAL_AUTHOR.avatar : creator?.avatar ?? post.authorAvatar ?? LOCAL_AUTHOR.avatar;
  const linkedPackage = creator ? PACKAGES.find((item) => item.creatorId === creator.id) : undefined;
  const reviews = creator
    ? [...getReviewsFor(creator.id), ...myReviews.filter((review) => review.targetId === creator.id)]
    : [];
  const related = POSTS.filter((item) => item.id !== post.id).slice(0, 2);
  const saved = isSaved(post.id);
  const shareUrl = buildShareUrl(`/post/${post.id}`);
  const shareTitle = `${post.title} · Guaiamu`;
  const shareText = `Li "${post.title}" no Guaiamu e encontrei ${post.placeName} no mapa vivo. Vem explorar esta história comigo.`;

  return (
    <div className="pb-8">
      <div className="relative h-56 bg-coastal-mist md:h-80">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.cover} alt={post.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/80 via-deep-navy/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-5 md:px-8">
          <Link href="/community" className="inline-flex items-center gap-1 text-label-sm font-bold text-white/80 hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" /> Voltar à comunidade
          </Link>
          <div className="mt-2 flex items-center gap-2">
            <span className="rounded-full bg-white/90 px-2.5 py-1 font-display text-label-sm font-bold uppercase tracking-wide text-guaiamu-blue">{post.category}</span>
            <span className="flex items-center gap-1 text-label-sm text-white/80"><MapPin className="h-3.5 w-3.5" /> {post.placeName}</span>
          </div>
          <h1 className="mt-2 max-w-3xl font-display text-headline-md font-extrabold leading-tight text-white md:text-headline-hero">
            {post.title}
          </h1>
          <p className="mt-2 max-w-2xl text-body-sm text-white/85 md:text-body-md">{post.subtitle}</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-6 md:grid-cols-12 md:px-8">
        <article className="md:col-span-8">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={authorAvatar} alt={authorName} className="h-11 w-11 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              {creator ? (
                <Link
                  href={creator.kind === "guia" && creator.guideId ? `/guide/${creator.guideId}` : `/business/${creator.id}`}
                  className="block truncate font-display text-label-lg font-bold text-deep-navy hover:underline"
                >
                  {authorName}
                </Link>
              ) : (
                <span className="block truncate font-display text-label-lg font-bold text-deep-navy">{authorName}</span>
              )}
              <p className="flex items-center gap-1 text-label-sm text-deep-navy/65">
                <CalendarDays className="h-3 w-3" /> {new Date(post.publishedAt).toLocaleDateString("pt-BR")} · {post.readMinutes} min de leitura
                {isLocalPost ? " · publicado neste dispositivo" : ""}
              </p>
            </div>
            {creator ? (
              <Button
                size="sm"
                variant={following.includes(creator.id) ? "soft" : "secondary"}
                onClick={() => toggleFollow(creator.id)}
              >
                {following.includes(creator.id) ? "Seguindo" : "Seguir"}
              </Button>
            ) : null}
          </div>

          <div className="mt-6 space-y-5">
            {post.body.map((paragraph, index) => (
              <p key={index} className={cn("text-body-md leading-[1.85] text-deep-navy/80", index === 0 && "first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-[3.2rem] first-letter:font-extrabold first-letter:leading-none first-letter:text-guaiamu-blue")}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2 border-y border-coastal-line py-3">
            <Button size="sm" variant={liked ? "soft" : "secondary"} onClick={() => toggleLikePost(post.id)}>
              <Heart className="h-4 w-4" fill={liked ? "currentColor" : "none"} /> {post.likes + (liked ? 1 : 0)}
            </Button>
            <Button
              size="sm"
              variant="secondary"
              title="Comentários chegam em breve"
              aria-label={`${post.comments} comentários — recurso ainda indisponível`}
              onClick={() => showToast("Comentários ainda não estão disponíveis nesta demonstração.")}
            >
              <MessageCircle className="h-4 w-4" /> {post.comments}
            </Button>
            <Button size="sm" variant="secondary" onClick={() => toggleSave(post.id)}>
              <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} /> {saved ? "Salvo" : "Salvar"}
            </Button>
            {isLocalPost ? null : (
              <Button size="sm" variant="ghost" onClick={() => setShareOpen(true)}>
                <Share2 className="h-4 w-4" /> Compartilhar
              </Button>
            )}
          </div>
          <p className="mt-2 text-label-sm text-deep-navy/65">
            {isLocalPost
              ? "História salva neste navegador — não há URL pública. Comentários e compartilhamento estão desativados."
              : "Comentários ainda não estão disponíveis. Por enquanto, você pode avaliar e compartilhar esta história."}
          </p>

          <section className="mt-7 overflow-hidden rounded-card bg-warm-sand p-4 ring-1 ring-coral/15">
            <div className="flex items-center gap-3">
              <MapStickerIcon sticker={post.sticker} size={48} label={`Figurinha ${post.placeName}`} />
              <div className="min-w-0 flex-1">
                <p className="font-display text-label-sm font-bold uppercase tracking-wide text-coral-ink">Este texto tem um lugar</p>
                <p className="font-display text-label-lg font-bold text-deep-navy">{post.placeName}</p>
                <p className="text-body-sm text-deep-navy/65">Abra o mapa e veja a figurinha, os pontos por perto e quem atua na região.</p>
              </div>
            </div>
            <Link href={`/map?place=${encodeURIComponent(post.id)}`} className="guaiamu-primary mt-4 w-full">
              <Compass className="h-4 w-4" /> Ver no mapa vivo
            </Link>
          </section>

          {creator ? (
            <section className="mt-8">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <span className="guaiamu-kicker">Avaliações de exemplo</span>
                  <h2 className="mt-1 font-display text-headline-sm font-bold text-deep-navy">Como foi com {authorName.split(" ")[0]}? (exemplo)</h2>
                </div>
                <Button size="sm" onClick={() => setReviewOpen(true)}><Star className="h-4 w-4" /> Avaliar</Button>
              </div>
              <div className="mt-4 space-y-3">
                {reviews.length === 0 ? (
                  <p className="rounded-card bg-coastal-mist p-4 text-body-sm text-deep-navy/65">Nenhuma avaliação de exemplo ainda. Seja a primeira pessoa a relatar como foi nesta vitrine.</p>
                ) : (
                  reviews.map((review) => (
                    <article key={review.id} className="rounded-card bg-white p-4 shadow-sm ring-1 ring-deep-navy/5">
                      <div className="flex items-center gap-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={review.avatar} alt={review.author} className="h-8 w-8 rounded-full object-cover" />
                        <span className="font-display text-label-md font-bold text-deep-navy">{review.author}</span>
                        <span className="text-label-sm text-deep-navy/65">· exemplo</span>
                        <Stars value={review.rating} size={12} className="ml-auto" />
                      </div>
                      <p className="mt-2 text-body-sm leading-relaxed text-deep-navy/75">{review.text}</p>
                      {review.response ? (
                        <p className="mt-2 rounded-xl bg-primary-soft p-2 text-label-sm text-deep-navy/70"><strong>Resposta do autor:</strong> {review.response.text}</p>
                      ) : null}
                    </article>
                  ))
                )}
              </div>
            </section>
          ) : null}
        </article>

        <aside className="space-y-4 md:col-span-4">
          <div className="sticky top-24 space-y-4">
            {creator ? (
              <div className="rounded-card bg-white p-4 shadow-card ring-1 ring-deep-navy/5">
                <span className="guaiamu-kicker">Autor da comunidade · exemplo</span>
                <div className="mt-3 flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={creator.avatar} alt={creator.name} className="h-14 w-14 rounded-full object-cover" />
                  <div className="min-w-0">
                    <p className="truncate font-display text-label-lg font-bold text-deep-navy">{creator.name}</p>
                    <Stars value={creator.rating} showValue />
                    <p className="text-label-sm text-deep-navy/65">{creator.reviews} avaliações de exemplo</p>
                  </div>
                </div>
                <p className="mt-3 text-body-sm text-deep-navy/65">{creator.tagline}</p>
                <Link
                  href={creator.kind === "guia" && creator.guideId ? `/guide/${creator.guideId}` : `/business/${creator.id}`}
                  className="guaiamu-secondary mt-4 w-full"
                >
                  Ver perfil completo <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/messages" className="guaiamu-primary mt-2 w-full">
                  <MessageCircle className="h-4 w-4" /> Conversar
                </Link>
              </div>
            ) : null}

            {linkedPackage ? (
              <div className="rounded-card bg-primary-soft p-4">
                <span className="guaiamu-kicker">Pacote relacionado</span>
                <p className="mt-1 font-display text-label-lg font-bold text-deep-navy">{linkedPackage.title}</p>
                <p className="mt-1 text-body-sm text-deep-navy/65">{linkedPackage.summary}</p>
                <p className="mt-2 font-display text-headline-sm font-extrabold text-guaiamu-blue">R$ {linkedPackage.price.toFixed(2).replace(".", ",")}</p>
                <Link href={`/packages#${linkedPackage.id}`} className="guaiamu-primary mt-3 w-full">Ver pacote <ArrowRight className="h-4 w-4" /></Link>
              </div>
            ) : null}

            <div className="rounded-card bg-secondary-container p-4">
              <span className="guaiamu-kicker">{creator ? "Selo da comunidade" : "História da comunidade"}</span>
              <p className="mt-1 font-display text-label-lg font-bold text-deep-navy">
                {creator ? (creator.badges[0] ?? "Criador da comunidade") : "Publicado neste dispositivo"}
              </p>
              <p className="mt-1 text-body-sm text-deep-navy/65">
                {creator
                  ? "Conquistas aparecem no perfil do autor e no mapa."
                  : "Esta história ficou salva neste navegador; conquistas e avaliações aqui são apenas ilustrativas."}
              </p>
            </div>
          </div>
        </aside>
      </div>

      <section className="mx-auto mt-10 max-w-6xl px-4 md:px-8">
        <span className="guaiamu-kicker">Continue lendo</span>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {related.map((item) => (
            <Link key={item.id} href={`/post/${item.id}`} className="flex gap-3 rounded-card bg-white p-3 shadow-card ring-1 ring-deep-navy/5 transition hover:-translate-y-0.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.cover} alt={item.title} className="h-20 w-24 shrink-0 rounded-xl object-cover" />
              <div>
                <p className="font-display text-label-md font-bold leading-snug text-deep-navy">{item.title}</p>
                <p className="mt-1 text-label-sm text-deep-navy/65">{item.authorName} · {item.readMinutes} min</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {creator ? (
        <ReviewForm open={reviewOpen} onClose={() => setReviewOpen(false)} targetId={creator.id} targetType={creator.kind === "guia" ? "guia" : "estabelecimento"} targetName={creator.name} />
      ) : null}

      {isLocalPost ? null : (
        <ShareSheet
          open={shareOpen}
          onClose={() => setShareOpen(false)}
          title={shareTitle}
          url={shareUrl}
          text={shareText}
        />
      )}
    </div>
  );
}
