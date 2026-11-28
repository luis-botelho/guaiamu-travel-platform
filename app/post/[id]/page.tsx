import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { POSTS, getPost } from "@/lib/data";
import { PostArticle } from "@/components/community/PostArticle";

export function generateStaticParams() {
  return POSTS.map((post) => ({ id: post.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const post = getPost(params.id);
  if (!post) return { title: "História não encontrada · Guaiamu" };
  return { title: `${post.title} · Guaiamu`, description: post.excerpt };
}

export default function PostPage({ params }: { params: { id: string } }) {
  const post = getPost(params.id);
  if (!post) notFound();
  return <PostArticle post={post} />;
}
