"use client";

import * as React from "react";
import Link from "next/link";
import {
  Anchor,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Bookmark,
  Compass,
  Heart,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { IMG, POSTS, SOCIAL_POSTS, getExperience } from "@/lib/data";
import { PostCard as BlogPostCard } from "@/components/community/PostCard";
import type { MascotPose, SocialPost } from "@/lib/types";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";
import { useApp } from "@/app/providers";
import { buildShareUrl, copyToClipboard } from "@/lib/share";
import { cn, formatBRL, formatNumber } from "@/lib/utils";

type StoryItem = {
  label: string;
  image?: string;
  pose?: MascotPose;
  href: string;
  highlight?: boolean;
};

const STORIES: StoryItem[] = [
  { label: "Caderno Guaiamu", pose: "welcome", href: "/community", highlight: true },
  { label: "Ilhas Botinas", image: IMG.botinasFeed, href: "/map#ilhas-botinas" },
  { label: "Lagoa Azul", image: IMG.lagoaAzul, href: "/post/lagoa-azul-antes-das-onze" },
  { label: "Aventureiro", image: IMG.aventureiro, href: "/map#aventureiro" },
  { label: "Saco do Céu", image: IMG.foodCaiçara, href: "/business/rest-canto-caiçara" },
  { label: "Portfólio de guias", image: IMG.speedboat, href: "/packages" },
];

/** Cada relato social aponta para a história canônica no caderno da comunidade. */
const RELATED_POST: Record<string, string> = {
  "post-lopes": "ilha-grande-em-tres-dias",
  "post-renan": "tartarugas-da-enseada",
  "post-dica": "lagoa-azul-antes-das-onze",
  "post-sabores": "mesa-do-canto-das-canoas",
};

const POST_TIME: Record<string, string> = {
  "post-lopes": "Anotado na trilha · 18 nov",
  "post-renan": "Anotado na enseada · 18 nov",
  "post-sabores": "Anotado no deque · 14 nov",
  "post-dica": "Dica ilustrativa · sem dado ao vivo",
};

function Story({ story }: { story: StoryItem }) {
  return (
    <Link
      href={story.href}
      className="flex w-[74px] shrink-0 flex-col items-center gap-1.5 text-left"
    >
      <span
        className={cn(
          "relative flex h-[70px] w-[70px] items-center justify-center rounded-full p-[3px] transition-transform active:scale-95",
          story.highlight ? "bg-coastal-gradient shadow-float" : "bg-surface-container-high",
        )}
      >
        <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white p-1">
          {story.pose ? (
            <GuaiamuMascot pose={story.pose} size={58} label={`Dica Guaiamu — ${story.label}`} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={story.image} alt={story.label} className="h-full w-full rounded-full object-cover" />
          )}
        </span>
        {story.highlight ? (
          <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-guaiamu-blue text-white shadow-md">
            <Anchor className="h-3 w-3" />
          </span>
        ) : null}
      </span>
      <span className="w-full truncate text-center font-display text-label-sm font-semibold text-deep-navy">
        {story.label}
      </span>
    </Link>
  );
}

function PostHeader({ post, verified }: { post: SocialPost; verified?: boolean }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-coastal-mist ring-1 ring-deep-navy/5">
        {post.id === "post-dica" ? (
          <GuaiamuMascot pose="welcome" size={40} label="Guaiamu" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.avatar} alt={post.author} className="h-full w-full object-cover" loading="lazy" />
        )}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate font-display text-label-lg font-bold text-deep-navy">
            {post.id === "post-dica" ? "Guaiamu" : post.author}
          </span>
          {verified ? <BadgeCheck className="h-4 w-4 shrink-0 fill-guaiamu-blue text-white" /> : null}
        </div>
        <span className="flex items-center gap-1 truncate text-label-sm text-guaiamu-blue">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{post.place}</span>
        </span>
      </div>
    </div>
  );
}

function EngagementBar({
  post,
  liked,
  onLike,
}: {
  post: SocialPost;
  liked: boolean;
  onLike: () => void;
}) {
  const { isSaved, toggleSave, showToast } = useApp();
  const saved = isSaved(post.id);
  const related = POSTS.find((item) => item.id === RELATED_POST[post.id]);

  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-5">
        <button
          onClick={onLike}
          aria-pressed={liked}
          aria-label="Curtir publicação"
          className={cn(
            "flex items-center gap-1.5 transition active:scale-95",
            liked ? "text-coral-ink" : "text-deep-navy/65 hover:text-coral-ink",
          )}
        >
          <Heart className={cn("h-6 w-6", liked && "fill-current")} />
          <span className="font-display text-label-md font-bold">{formatNumber(post.likes + (liked ? 1 : 0))}</span>
        </button>
        <Link
          href={`/post/${related?.id ?? "lagoa-azul-antes-das-onze"}`}
          aria-label="Ler comentários no caderno da comunidade"
          className="flex items-center gap-1.5 text-deep-navy/65 transition hover:text-guaiamu-blue"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="font-display text-label-md font-bold">{formatNumber(related?.comments ?? post.comments)}</span>
        </Link>
        <button
          aria-label="Compartilhar publicação"
          onClick={async () => {
            const sharePost = POSTS.find((item) => item.id === RELATED_POST[post.id]);
            const href = sharePost ? `/post/${sharePost.id}` : "/feed";
            const copied = await copyToClipboard(buildShareUrl(href));
            if (copied) showToast("Link da publicação copiado para compartilhar!");
            else showToast("Não foi possível copiar o link agora.");
          }}
          className="text-deep-navy/65 transition hover:text-guaiamu-blue"
        >
          <Send className="h-6 w-6" />
        </button>
      </div>
      <button
        onClick={() => toggleSave(post.id)}
        aria-pressed={saved}
        aria-label="Salvar publicação"
        className={cn("transition active:scale-90", saved ? "text-guaiamu-blue" : "text-deep-navy/65")}
      >
        <Bookmark className={cn("h-6 w-6", saved && "fill-current")} />
      </button>
    </div>
  );
}

function BookingPanel() {
  const experience = getExperience("ilhas-paradisiacas");

  return (
    <div className="border-y border-coastal-line bg-primary-soft/60 px-4 py-3">
      <div className="flex items-center gap-1.5 text-label-sm font-bold text-guaiamu-blue">
        <ShieldCheck className="h-3.5 w-3.5" />
        Cadastur: exemplo de verificação
        <span className="text-deep-navy/65">•</span>
        <span className="text-deep-navy/65">Enseada de Palmas</span>
      </div>
      <span
        title="Exemplo ilustrativo; não é uma condição do mar em tempo real"
        className="mt-2 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 font-display text-label-sm font-bold text-deep-navy shadow-sm"
      >
        <Sparkles className="h-3 w-3 text-coral-ink" />
        Condição ilustrativa · mar de espelho
      </span>
      <div className="mt-3 rounded-2xl bg-white p-3 shadow-card ring-1 ring-deep-navy/5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="guaiamu-kicker">Roteiro de exemplo</span>
            <h3 className="mt-1 font-display text-headline-sm font-bold text-deep-navy">Ilhas Paradisíacas</h3>
            <p className="mt-0.5 text-body-sm text-deep-navy/65">Lancha privada ou compartilhada · horários ilustrativos</p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-secondary-container px-2.5 py-1 font-display text-label-sm font-bold text-on-secondary-container">
            <Star className="h-3 w-3 fill-coral text-coral-ink" />
            {experience?.rating.toFixed(2) ?? "4.98"}
          </span>
        </div>
        <div className="mt-3 flex items-end gap-1 border-t border-coastal-line pt-3">
          <span className="text-body-sm text-deep-navy/65">valor ilustrativo a partir de</span>
          <span className="font-display text-headline-md font-extrabold text-guaiamu-blue">
            {formatBRL(experience?.price ?? 180)}
          </span>
          <span className="mb-1 text-label-sm text-deep-navy/65">/pessoa</span>
        </div>
        <p className="mt-1 text-label-sm text-deep-navy/65">Preço e horário ilustrativos nesta demonstração.</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link
            href={`/experience/${experience?.id ?? "ilhas-paradisiacas"}`}
            className="guaiamu-primary h-10 px-2 text-label-sm"
          >
            <Anchor className="h-4 w-4" />
            Ver exemplo de reserva
          </Link>
          <Link
            href="/guide/capitao-renan"
            className="guaiamu-secondary h-10 px-2 text-label-sm"
          >
            <MessageCircle className="h-4 w-4" />
            Perfil do guia
          </Link>
        </div>
      </div>
    </div>
  );
}

function MascotTipPost({ post }: { post: SocialPost }) {
  const { isSaved, toggleSave } = useApp();
  const [useful, setUseful] = React.useState(false);
  const saved = isSaved(post.id);

  return (
    <article className="overflow-hidden rounded-card bg-warm-sand shadow-card ring-1 ring-coral/15">
      <PostHeader post={post} />
      <div className="mx-4 flex items-center gap-3 rounded-2xl bg-white/80 p-3">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white">
          <GuaiamuMascot pose="safety" size={64} label="Dica do Guaiamu" />
        </span>
        <div className="min-w-0">
          <span className="flex items-center gap-1 font-display text-label-sm font-bold uppercase tracking-wide text-coral-ink">
            <Sparkles className="h-3.5 w-3.5" />
            Dica do Mascote
          </span>
          <h3 className="mt-1 font-display text-headline-sm font-bold text-deep-navy">
            Segredo de navegante para Ilha Grande
          </h3>
          <span className="mt-1 block text-label-sm text-deep-navy/65">Guaiamu · dica ilustrativa</span>
        </div>
      </div>
      <div className="px-4 py-3">
        <div className="flex gap-2 rounded-2xl bg-white/90 p-3 ring-1 ring-coral/10">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-coral-ink" />
          <p className="text-body-sm leading-snug text-deep-navy/85">{post.caption}</p>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <button
            onClick={() => setUseful((value) => !value)}
            aria-pressed={useful}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 font-display text-label-md font-bold transition active:scale-95",
              useful ? "bg-coral text-white" : "bg-white text-deep-navy shadow-sm",
            )}
          >
            <Heart className={cn("h-4 w-4", useful && "fill-current")} />
            Útil ({formatNumber(post.likes + (useful ? 1 : 0))})
          </button>
          <button
            onClick={() => toggleSave(post.id)}
            aria-pressed={saved}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-3.5 font-display text-label-md font-bold shadow-sm transition active:scale-95",
              saved ? "text-guaiamu-blue" : "text-deep-navy/65",
            )}
          >
            <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
            Salvar no Guia
          </button>
        </div>
      </div>
    </article>
  );
}

function PostCard({ post }: { post: SocialPost }) {
  const { addToTrip } = useApp();
  const [liked, setLiked] = React.useState(false);
  const isLopes = post.id === "post-lopes";
  const isRenan = post.id === "post-renan";
  const isFood = post.id === "post-sabores";
  const related = POSTS.find((item) => item.id === RELATED_POST[post.id]);

  return (
    <article className="guaiamu-card overflow-hidden">
      <PostHeader post={post} verified={isRenan} />

      <div className="relative aspect-[4/3] w-full overflow-hidden bg-coastal-mist">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.image} alt={post.place} className="h-full w-full object-cover" loading="lazy" />
        {isLopes ? (
          <>
            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 font-display text-label-sm font-bold text-deep-navy shadow-sm backdrop-blur-md"
                >
                  <Compass className="h-3 w-3 text-guaiamu-blue" />
                  {tag}
                </span>
              ))}
            </div>
            <span className="absolute bottom-3 right-3 rounded-full bg-deep-navy/70 px-2.5 py-1 font-display text-label-sm font-bold text-white backdrop-blur-md">
              1/3
            </span>
          </>
        ) : null}
        {isFood ? (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 font-display text-label-sm font-bold text-deep-navy shadow-sm backdrop-blur-md">
            <Star className="h-3 w-3 fill-coral text-coral-ink" />
            {post.tags[0]}
          </span>
        ) : null}
        {isRenan ? (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-deep-navy/70 px-2.5 py-1 font-display text-label-sm font-bold text-white backdrop-blur-md">
            <Anchor className="h-3 w-3" />
            Enseada de Palmas
          </span>
        ) : null}
      </div>

      {isLopes ? (
        <div className="flex items-center justify-between gap-2 border-b border-coastal-line bg-coastal-mist px-4 py-2.5">
          <Link href="/map#lopes-mendes" className="inline-flex items-center gap-1.5 font-display text-label-md font-bold text-guaiamu-blue">
            <MapPin className="h-4 w-4" />
            Ver no mapa
          </Link>
          <button
            onClick={() => addToTrip("lopes-mendes")}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-guaiamu-blue px-3 font-display text-label-sm font-bold text-white transition active:scale-95"
          >
            <Bookmark className="h-3.5 w-3.5" />
            Adicionar ao Roteiro
          </button>
        </div>
      ) : null}

      {isRenan ? <BookingPanel /> : null}

      {isFood ? (
        <div className="flex items-center justify-between gap-2 border-b border-coastal-line bg-coastal-mist px-4 py-2.5">
          <Link href="/map#rest-canto-caiçara" className="inline-flex items-center gap-1.5 font-display text-label-md font-bold text-guaiamu-blue">
            <MapPin className="h-4 w-4" />
            Como chegar de barco
          </Link>
          <Link
            href="/business/rest-canto-caiçara"
            className="inline-flex items-center gap-1.5 font-display text-label-md font-bold text-guaiamu-blue"
          >
            Ver perfil do lugar
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : null}

      <div className="px-4 pb-4 pt-3">
        <EngagementBar post={post} liked={liked} onLike={() => setLiked((value) => !value)} />
        <p className="mt-3 text-body-md leading-snug text-deep-navy">
          <strong className="font-display text-label-lg font-bold">{post.handle}</strong> {post.caption}
        </p>
        <span className="mt-1.5 block text-label-sm text-deep-navy/65">
          {POST_TIME[post.id] ?? "Anotado no caderno"}
        </span>
        {related ? (
          <Link
            href={`/post/${related.id}`}
            className="mt-3 inline-flex items-center gap-1 font-display text-label-md font-bold text-guaiamu-blue hover:underline"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Abrir a história completa
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </article>
  );
}

export default function FeedPage() {
  return (
    <div className="animate-fade-up pb-6">
      <section className="border-b border-coastal-line bg-white px-4 py-3">
        <span className="guaiamu-kicker">Cadernos da comunidade</span>
        <div className="flex items-center gap-2">
          <h1 className="font-display text-headline-sm font-bold text-deep-navy">Feed</h1>
          <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2.5 py-1 font-display text-label-sm font-bold text-guaiamu-blue">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Da comunidade
          </span>
        </div>
        <p className="mt-1 text-body-sm text-deep-navy/65">
          O que foi anotado na baía, sempre com caminho de volta ao mapa.
        </p>
        <div className="no-scrollbar -mx-1 mt-3 flex gap-3 overflow-x-auto px-1 pb-1">
          {STORIES.map((story) => (
            <Story key={story.label} story={story} />
          ))}
        </div>
      </section>

      <section className="px-4 pt-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <span className="guaiamu-kicker">Do feed para o mapa</span>
            <h2 className="font-display text-headline-sm font-bold text-deep-navy">Histórias que viram roteiro</h2>
          </div>
          <Link href="/community" className="inline-flex items-center gap-1 font-display text-label-sm font-bold text-guaiamu-blue">
            Abrir comunidade <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-3 flex flex-col gap-3">
          {POSTS.slice(0, 2).map((post) => <BlogPostCard key={post.id} post={post} />)}
        </div>
      </section>

      <div className="flex flex-col gap-4 px-4 pt-6">
        {SOCIAL_POSTS.map((post) =>
          post.id === "post-dica" ? (
            <MascotTipPost key={post.id} post={post} />
          ) : (
            <PostCard key={post.id} post={post} />
          ),
        )}
      </div>

      <div className="px-4 pt-5 text-center">
        <p className="text-body-sm text-deep-navy/65">
          Cada relato termina em um ponto do mapa, um guia ou uma conversa.
        </p>
        <Link href="/community" className="guaiamu-primary mt-3">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          Escrever no caderno
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
