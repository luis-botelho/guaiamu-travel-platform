"use client";

import Link from "next/link";
import { ArrowRight, Clock3, Heart, MapPin, MessageCircle } from "lucide-react";
import { MapStickerIcon } from "@/components/map/MapStickerIcon";
import { useApp } from "@/app/providers";
import { LOCAL_AUTHOR } from "@/lib/data";
import type { CommunityPost } from "@/lib/types";
import { cn } from "@/lib/utils";

export function PostCard({
  post,
  featured = false,
  className,
}: {
  post: CommunityPost;
  featured?: boolean;
  className?: string;
}) {
  const { likedPosts, toggleLikePost } = useApp();
  const liked = likedPosts.includes(post.id);
  const isLocalAuthor = post.authorId === LOCAL_AUTHOR.id;
  const authorHref = isLocalAuthor
    ? null
    : post.authorKind === "guia" && post.linkedGuideId
      ? `/guide/${post.linkedGuideId}`
      : `/business/${post.authorId}`;

  return (
    <article
      className={cn(
        "overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5 transition hover:-translate-y-0.5 hover:shadow-float",
        featured && "md:col-span-2 md:grid md:grid-cols-2",
        className,
      )}
    >
      <Link href={`/post/${encodeURIComponent(post.id)}`} className={cn("relative block", featured && "md:h-full")} aria-label={`Ler ${post.title}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.cover} alt={post.title} className={cn("h-44 w-full object-cover", featured && "md:h-full md:min-h-[18rem]")} />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 p-1 shadow-card backdrop-blur-sm">
          <MapStickerIcon sticker={post.sticker} size={32} label={`Figurinha ${post.placeName}`} />
        </span>
      </Link>
      <div className="flex flex-col p-4">
        <div className="flex items-center gap-2 text-label-sm text-deep-navy/65">
          <span className="font-display font-bold uppercase tracking-wide text-guaiamu-blue">{post.category}</span>
          <span>·</span>
          <span className="flex items-center gap-1"><Clock3 className="h-3 w-3" /> {post.readMinutes} min</span>
        </div>
        <h3 className={cn("mt-2 font-display font-bold leading-snug text-deep-navy", featured ? "text-headline-sm md:text-headline-md" : "text-label-lg")}>
          <Link href={`/post/${encodeURIComponent(post.id)}`} className="hover:underline">{post.title}</Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-body-sm leading-relaxed text-deep-navy/65">{post.excerpt}</p>

        <div className="mt-3 flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.authorAvatar} alt={post.authorName} className="h-7 w-7 rounded-full object-cover" />
          {authorHref ? (
            <Link href={authorHref} className="truncate text-label-sm font-bold text-deep-navy hover:underline">
              {post.authorName}
            </Link>
          ) : (
            <span className="truncate text-label-sm font-bold text-deep-navy" aria-label={`Autor: ${LOCAL_AUTHOR.name}, neste navegador`}>
              {post.authorName}
              <span className="ml-1 font-normal text-deep-navy/65">· neste navegador</span>
            </span>
          )}
          <span className="ml-auto flex items-center gap-1 text-label-sm text-deep-navy/65">
            <Heart className="h-3.5 w-3.5" /> {post.likes + (liked ? 1 : 0)}
          </span>
          <span className="flex items-center gap-1 text-label-sm text-deep-navy/65">
            <MessageCircle className="h-3.5 w-3.5" /> {post.comments}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2 border-t border-coastal-line pt-3">
          <Link href={`/map#${encodeURIComponent(post.id)}`} className="inline-flex items-center gap-1 font-display text-label-sm font-bold text-guaiamu-blue hover:underline">
            <MapPin className="h-3.5 w-3.5" /> Ver no mapa
          </Link>
          <button
            onClick={() => toggleLikePost(post.id)}
            aria-label={liked ? "Remover curtida" : "Curtir publicação"}
            className={cn("ml-auto flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-coastal-mist", liked && "text-coral-ink")}
          >
            <Heart className="h-4 w-4" fill={liked ? "currentColor" : "none"} />
          </button>
          <Link href={`/post/${encodeURIComponent(post.id)}`} aria-label={`Ler ${post.title}`} className="flex h-11 w-11 items-center justify-center rounded-full text-guaiamu-blue transition hover:bg-primary-soft focus-visible:ring-2 focus-visible:ring-guaiamu-blue">
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
