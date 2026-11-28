"use client";

import * as React from "react";
import Link from "next/link";
import { Compass, Feather, MapPin, PenLine, Sparkles } from "lucide-react";
import { useApp } from "@/app/providers";
import { IMG, POSTS } from "@/lib/data";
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

export default function CommunityPage() {
  const { myPosts, publishPost, showToast } = useApp();
  const [category, setCategory] = React.useState<PostCategory | "todos">("todos");
  const [composerOpen, setComposerOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [excerpt, setExcerpt] = React.useState("");
  const [placeName, setPlaceName] = React.useState("Lagoa Azul");
  const [sticker, setSticker] = React.useState<MapStickerId>("guaiamu");
  const [postCategory, setPostCategory] = React.useState<PostCategory>("dica");

  const allPosts = React.useMemo(() => [...myPosts, ...POSTS], [myPosts]);
  const posts = category === "todos" ? allPosts : allPosts.filter((post) => post.category === category);
  const [featured, ...rest] = posts;

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (title.trim().length < 6 || excerpt.trim().length < 12) {
      showToast("Dê um título e um resumo um pouco maiores.");
      return;
    }

    const post: CommunityPost = {
      id: `post-${Date.now()}`,
      title: title.trim(),
      subtitle: "Publicado pela comunidade Guaiamu",
      excerpt: excerpt.trim(),
      body: [excerpt.trim(), "Continue esta história no mapa da comunidade e convide outras pessoas a complementar."],
      category: postCategory,
      authorId: "voce",
      authorName: "Você",
      authorAvatar: IMG.avatar,
      authorKind: "guia",
      publishedAt: new Date().toISOString().slice(0, 10),
      readMinutes: 2,
      cover: IMG.hiddenCove,
      coordinates: [-44.697, -23.048],
      sticker,
      placeName: placeName.trim() || "Ilha Grande",
      tags: ["comunidade", postCategory],
      likes: 0,
      comments: 0,
      linkedCreatorId: "guia-renan",
    };

    publishPost(post);
    setTitle("");
    setExcerpt("");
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
          <p className="mt-1 text-body-sm text-deep-navy/60">Guias e estabelecimentos publicam aqui e viram referência para viajantes.</p>
        </div>
        <div className="rounded-card bg-secondary-container p-4">
          <MapPin className="h-5 w-5 text-mangrove-green" />
          <p className="mt-2 font-display text-label-lg font-bold text-deep-navy">Tudo sai do mapa</p>
          <p className="mt-1 text-body-sm text-deep-navy/60">Cada publicação escolhe uma figurinha e volta para o ponto exato.</p>
        </div>
        <div className="rounded-card bg-warm-sand p-4">
          <Sparkles className="h-5 w-5 text-coral" />
          <p className="mt-2 font-display text-label-lg font-bold text-deep-navy">Títulos da comunidade</p>
          <p className="mt-1 text-body-sm text-deep-navy/60">Boas histórias rendem conquistas e destaque para o autor.</p>
        </div>
      </section>

      <BottomSheet open={composerOpen} onClose={() => setComposerOpen(false)} title="Nova história" subtitle="Ela vai aparecer na comunidade e no mapa.">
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
              <span className="font-display text-label-md font-bold text-deep-navy">Ponto no mapa</span>
              <input value={placeName} onChange={(event) => setPlaceName(event.target.value)} className="guaiamu-input mt-1" />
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
          <Button type="submit" fullWidth>Publicar no mapa <MapPin className="h-4 w-4" /></Button>
        </form>
      </BottomSheet>
    </div>
  );
}
