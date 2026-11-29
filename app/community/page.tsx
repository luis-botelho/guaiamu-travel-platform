"use client";

import * as React from "react";
import Link from "next/link";
import { Compass, Feather, MapPin, PenLine, Sparkles } from "lucide-react";
import { useApp } from "@/app/providers";
import {
  IMG,
  LOCAL_AUTHOR,
  LOCAL_GENERAL_COORDINATES,
  LOCAL_POST_COORDINATES,
  LOCAL_VILLAGE_COORDINATES,
  POSTS,
  createLocalId,
  normalizeLocalPost,
} from "@/lib/data";
import type { CommunityPost, MapStickerId, PostCategory } from "@/lib/types";
import { PostCard } from "@/components/community/PostCard";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<{ id: PostCategory | "todos"; label: string }> = [
  { id: "todos", label: "Tudo" },
  { id: "roteiro", label: "Roteiros" },
  { id: "dica", label: "Dicas" },
  { id: "gastronomia", label: "Gastronomia" },
  { id: "nautica", label: "Mar & vida" },
  { id: "historia", label: "Histórias" },
  { id: "curiosidade", label: "Curiosidades" },
];

const STICKERS: MapStickerId[] = ["guaiamu", "gaivota", "tartaruga", "barco", "restaurante", "guia", "tesouro", "recife", "lua"];

/** Nenhuma coordenada é copiada de perfil de terceiro: são apenas pontos amplos da baía. */
const LOCATION_OPTIONS = [
  { id: "lagoa", label: "Lagoa Azul (aproximado)", coordinates: LOCAL_POST_COORDINATES },
  { id: "vila", label: "Vila do Abraão (aproximado)", coordinates: LOCAL_VILLAGE_COORDINATES },
  { id: "geral", label: "Baía da Ilha Grande (sem ponto exato)", coordinates: LOCAL_GENERAL_COORDINATES },
] as const;

type LocationMode = (typeof LOCATION_OPTIONS)[number]["id"];

export default function CommunityPage() {
  const { myPosts, publishPost, showToast } = useApp();
  const [category, setCategory] = React.useState<PostCategory | "todos">("todos");
  const [composerOpen, setComposerOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [excerpt, setExcerpt] = React.useState("");
  const [placeName, setPlaceName] = React.useState("");
  const [sticker, setSticker] = React.useState<MapStickerId>("guaiamu");
  const [postCategory, setPostCategory] = React.useState<PostCategory>("dica");
  const [locationMode, setLocationMode] = React.useState<LocationMode>("lagoa");
  const [locationConsent, setLocationConsent] = React.useState(false);
  const [lastPublished, setLastPublished] = React.useState<{ id: string; title: string } | null>(null);

  const localPosts = React.useMemo(
    () => myPosts.map(normalizeLocalPost).filter((post): post is CommunityPost => post !== null),
    [myPosts],
  );

  const allPosts = React.useMemo(() => {
    const localIds = new Set(localPosts.map((post) => post.id));
    return [...localPosts, ...POSTS.filter((post) => !localIds.has(post.id))];
  }, [localPosts]);

  const posts = category === "todos" ? allPosts : allPosts.filter((post) => post.category === category);
  const [featured, ...rest] = posts;
  const location = LOCATION_OPTIONS.find((option) => option.id === locationMode) ?? LOCATION_OPTIONS[0];

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (title.trim().length < 6 || excerpt.trim().length < 12) {
      showToast("Dê um título e um resumo um pouco maiores.");
      return;
    }
    if (!locationConsent) {
      showToast("Confirme que o local aproximado pode virar figurinha no mapa desta demonstração.");
      return;
    }

    const id = createLocalId("post");
    const placeLabel = placeName.trim() || location.label;
    const post: CommunityPost = {
      id,
      title: title.trim(),
      subtitle: "Local aproximado · salvo neste navegador",
      excerpt: excerpt.trim(),
      body: [
        excerpt.trim(),
        `Escolhi o local aproximado “${placeLabel}”. Ele aparece como figurinha no mapa desta demonstração, apenas neste navegador — nada foi enviado a um servidor.`,
      ],
      category: postCategory,
      authorId: LOCAL_AUTHOR.id,
      authorName: LOCAL_AUTHOR.name,
      authorAvatar: LOCAL_AUTHOR.avatar,
      authorKind: "guia",
      publishedAt: new Date().toISOString().slice(0, 10),
      readMinutes: 2,
      cover: IMG.hiddenCove,
      coordinates: location.coordinates,
      sticker,
      placeName: placeLabel,
      tags: ["comunidade", postCategory, "local aproximado"],
      likes: 0,
      comments: 0,
      // Sem linkedCreatorId/linkedGuideId: autor local não é apresentado como outro guia.
    };

    publishPost(post);
    setLastPublished({ id, title: post.title });
    setTitle("");
    setExcerpt("");
    setPlaceName("");
    setLocationMode("lagoa");
    setLocationConsent(false);
    setComposerOpen(false);
  }

  return (
    <div className="px-4 pb-8 pt-5 md:px-8 md:pt-7">
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="guaiamu-kicker">Cadernos da baía</span>
          <h1 className="mt-1 font-display text-headline-lg font-extrabold text-deep-navy md:text-headline-hero">
            Comunidade
          </h1>
          <p className="mt-1 max-w-2xl text-body-sm leading-relaxed text-deep-navy/60">
            Histórias escritas por quem vive, guia e ama a Ilha Grande. Cada texto tem um lugar no mapa e um autor para conhecer.
          </p>
        </div>
        <GuaiamuMascot pose="local_guide" size={76} animate label="Guaiamu com chapéu de guia" className="hidden shrink-0 md:block" />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Button onClick={() => setComposerOpen(true)}>
          <PenLine className="h-4 w-4" /> Escrever uma história
        </Button>
        <Link href="/map" className="guaiamu-secondary">
          <Compass className="h-4 w-4" /> Explorar mapa vivo
        </Link>
      </div>
      <p className="mt-2 text-label-sm text-deep-navy/65">
        Suas histórias ficam salvas neste navegador e aparecem no mapa local. Nada é enviado a um servidor nesta demonstração.
      </p>

      {lastPublished ? (
        <div className="mt-4 rounded-card bg-primary-soft p-4 ring-1 ring-guaiamu-blue/10" role="status">
          <div className="flex items-start gap-3">
            <GuaiamuMascot pose="celebrating" size={48} label="Guaiamu comemorando a história" className="shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-label-lg font-bold text-deep-navy">{lastPublished.title}</p>
              <p className="mt-1 text-body-sm leading-relaxed text-deep-navy/70">
                Anotei sua história no caderno deste dispositivo. Ela já aparece na comunidade e no mapa aqui. Sem backend, fica salva neste navegador — nada foi enviado a um servidor.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link href={`/post/${encodeURIComponent(lastPublished.id)}`} className="guaiamu-primary">
                  Ler minha história
                </Link>
                <Link href={`/map#${encodeURIComponent(lastPublished.id)}`} className="guaiamu-secondary">
                  <MapPin className="h-4 w-4" /> Ver no mapa
                </Link>
                <button
                  type="button"
                  onClick={() => setLastPublished(null)}
                  className="rounded-full px-3 py-2 font-display text-label-sm font-bold text-deep-navy/65 hover:bg-white/70"
                >
                  Fechar aviso
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
        {CATEGORIES.map((item) => (
          <button
            key={item.id}
            onClick={() => setCategory(item.id)}
            className={cn(
              "guaiamu-chip border text-label-sm",
              category === item.id ? "border-guaiamu-blue bg-primary-soft text-guaiamu-blue" : "border-coastal-line bg-white text-deep-navy/60",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {featured ? (
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <PostCard post={featured} featured />
          {rest.slice(0, 4).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-card bg-warm-sand p-6 text-center">
          <GuaiamuMascot pose="confused" size={80} label="Guaiamu procurando histórias" className="mx-auto" />
          <p className="mt-2 font-display text-label-lg font-bold text-deep-navy">Ainda não há histórias nesta categoria.</p>
          <p className="mt-1 text-body-sm text-deep-navy/60">Que tal ser o primeiro a escrever?</p>
        </div>
      )}

      <section className="mt-8 grid gap-3 md:grid-cols-3">
        <div className="rounded-card bg-primary-soft p-4">
          <Feather className="h-5 w-5 text-guaiamu-blue" />
          <p className="mt-2 font-display text-label-lg font-bold text-deep-navy">Seu texto, seu portfólio</p>
          <p className="mt-1 text-body-sm text-deep-navy/65">Guias e estabelecimentos publicam aqui e viram referência para viajantes.</p>
        </div>
        <div className="rounded-card bg-secondary-container p-4">
          <MapPin className="h-5 w-5 text-green-ink" />
          <p className="mt-2 font-display text-label-lg font-bold text-deep-navy">Tudo sai do mapa</p>
          <p className="mt-1 text-body-sm text-deep-navy/65">Cada publicação escolhe uma figurinha e volta para o local aproximado escolhido.</p>
        </div>
        <div className="rounded-card bg-warm-sand p-4">
          <Sparkles className="h-5 w-5 text-coral-ink" />
          <p className="mt-2 font-display text-label-lg font-bold text-deep-navy">Títulos da comunidade</p>
          <p className="mt-1 text-body-sm text-deep-navy/65">Boas histórias rendem conquistas e destaque para o autor.</p>
        </div>
      </section>

      <BottomSheet
        open={composerOpen}
        onClose={() => setComposerOpen(false)}
        title="Nova história"
        subtitle="Ela fica neste navegador e ganha uma figurinha no mapa desta demonstração."
      >
        <form onSubmit={submit} className="space-y-4">
          <label className="block">
            <span className="font-display text-label-md font-bold text-deep-navy">Título</span>
            <input value={title} onChange={(event) => setTitle(event.target.value)} className="guaiamu-input mt-1" placeholder="Ex.: O melhor horário para ver tartarugas" />
          </label>
          <label className="block">
            <span className="font-display text-label-md font-bold text-deep-navy">Resumo</span>
            <textarea value={excerpt} onChange={(event) => setExcerpt(event.target.value)} rows={3} className="guaiamu-input mt-1 h-auto !py-3" placeholder="Conte em duas ou três linhas o que o viajante vai encontrar." />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="font-display text-label-md font-bold text-deep-navy">Nome do lugar (opcional)</span>
              <input
                value={placeName}
                onChange={(event) => setPlaceName(event.target.value)}
                className="guaiamu-input mt-1"
                placeholder="Ex.: Lagoa Azul, Vila do Abraão..."
              />
            </label>
            <label className="block">
              <span className="font-display text-label-md font-bold text-deep-navy">Categoria</span>
              <select value={postCategory} onChange={(event) => setPostCategory(event.target.value as PostCategory)} className="guaiamu-input mt-1">
                {CATEGORIES.filter((item) => item.id !== "todos").map((item) => (
                  <option key={item.id} value={item.id}>{item.label}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="block">
            <span className="font-display text-label-md font-bold text-deep-navy">Local aproximado</span>
            <select
              value={locationMode}
              onChange={(event) => setLocationMode(event.target.value as LocationMode)}
              className="guaiamu-input mt-1"
            >
              {LOCATION_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>{option.label}</option>
              ))}
            </select>
            <span className="mt-1 block text-label-sm text-deep-navy/65">
              Você pode escolher um ponto aproximado ou usar a baía inteira, sem coordenada exata.
            </span>
          </label>
          <div>
            <p className="font-display text-label-md font-bold text-deep-navy">Figurinha da história</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {STICKERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSticker(item)}
                  aria-label={`Escolher figurinha ${item}`}
                  className={cn("rounded-full border-2 p-1 transition", sticker === item ? "border-guaiamu-blue" : "border-transparent")}
                >
                  <span className="block rounded-full bg-warm-sand p-1 text-xl">{item === "tartaruga" ? "🐢" : item === "gaivota" ? "🕊️" : item === "barco" ? "⛵" : item === "restaurante" ? "🍽️" : item === "guia" ? "🧭" : item === "tesouro" ? "💎" : item === "recife" ? "🪸" : item === "lua" ? "🌙" : "🦀"}</span>
                </button>
              ))}
            </div>
          </div>
          <label className="flex items-start gap-2 rounded-xl bg-coastal-mist p-3 text-body-sm leading-relaxed text-deep-navy/70">
            <input
              type="checkbox"
              checked={locationConsent}
              onChange={(event) => setLocationConsent(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-guaiamu-blue"
            />
            <span>Entendo que o local escolhido aparecerá como figurinha no mapa desta demonstração, apenas neste navegador.</span>
          </label>
          <Button type="submit" fullWidth>
            Anotar neste navegador <MapPin className="h-4 w-4" />
          </Button>
        </form>
      </BottomSheet>
    </div>
  );
}
