"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Compass, MapPin } from "lucide-react";
import { LOCAL_AUTHOR, normalizeLocalPost } from "@/lib/data";
import { STORAGE_KEYS } from "@/lib/storageKeys";
import type { CommunityPost } from "@/lib/types";
import { PostArticle } from "@/components/community/PostArticle";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";

/**
 * Posts publicados localmente vivem apenas no localStorage.
 * O post do catálogo chega como fallback pelo servidor; o registro local tem precedência.
 */
export function PostArticleClient({ id, fallback }: { id: string; fallback?: CommunityPost }) {
  const [localPost, setLocalPost] = React.useState<CommunityPost | null>(null);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.myPosts);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        const match = parsed.find((item) => item && typeof item === "object" && (item as { id?: unknown }).id === id);
        setLocalPost(match ? normalizeLocalPost(match) : null);
      }
    } catch {
      setLocalPost(null);
    }
    setReady(true);
  }, [id]);

  const post = localPost ?? fallback;

  if (!post) {
    if (!ready) {
      return (
        <div className="px-4 py-10 text-center text-body-sm text-deep-navy/60" aria-live="polite">
          Abrindo história...
        </div>
      );
    }
    return (
      <div className="mx-auto max-w-md px-4 py-12 text-center">
        <GuaiamuMascot pose="confused" size={88} label="Guaiamu procurando a história" className="mx-auto" />
        <h1 className="mt-3 font-display text-headline-sm font-extrabold text-deep-navy">História não encontrada</h1>
        <p className="mt-2 text-body-sm leading-relaxed text-deep-navy/60">
          Ela pode existir apenas em outro navegador: histórias locais não são enviadas a um servidor nesta demonstração.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link href="/community" className="guaiamu-primary">
            <ArrowLeft className="h-4 w-4" /> Voltar à comunidade
          </Link>
          <Link href="/map" className="guaiamu-secondary">
            <MapPin className="h-4 w-4" /> Explorar mapa
          </Link>
        </div>
      </div>
    );
  }

  const isLocal = post.authorId === LOCAL_AUTHOR.id;

  return (
    <>
      {isLocal ? (
        <div className="mx-auto max-w-6xl px-4 pt-4 md:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-card bg-primary-soft p-4 text-body-sm leading-relaxed text-deep-navy/70">
            <span className="font-display font-bold text-guaiamu-blue">{LOCAL_AUTHOR.name} · neste navegador</span>
            <span className="min-w-[16rem] flex-1">
              Anotei esta história no caderno deste dispositivo. Sem backend, ela fica salva neste navegador — nada foi enviado a um servidor. Sem perfil verificado.
            </span>
            <Link href={`/map?place=${encodeURIComponent(post.id)}`} className="inline-flex items-center gap-1 font-display text-label-sm font-bold text-guaiamu-blue hover:underline">
              <Compass className="h-4 w-4" /> Ver no mapa <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      ) : null}
      <PostArticle post={post} />
    </>
  );
}
