import type { Metadata } from "next";
import { POSTS, getPost } from "@/lib/data";
import { PostArticleClient } from "@/components/community/PostArticleClient";
import { JsonLd, absoluteUrl, breadcrumbNode, websiteNode } from "@/components/seo/JsonLd";

function decodeId(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function generateStaticParams() {
  return POSTS.map((post) => ({ id: post.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id: routeId } = await params;
  // O layout já aplica o sufixo "· Guaiamu"; não repetimos aqui.
  const post = getPost(decodeId(routeId));
  if (!post) return { title: "História da comunidade", robots: { index: false, follow: false } };

  const url = absoluteUrl(`/post/${encodeURIComponent(post.id)}`);
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      publishedTime: post.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: routeId } = await params;
  const id = decodeId(routeId);
  // Posts locais só existem no navegador; o cliente verifica localStorage primeiro.
  const post = getPost(id);
  const url = post ? absoluteUrl(`/post/${encodeURIComponent(post.id)}`) : undefined;

  return (
    <>
      {post && url ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              websiteNode(),
              breadcrumbNode([
                { name: "Início", path: "/" },
                { name: "Comunidade", path: "/community" },
                { name: post.title },
              ]),
              {
                "@type": "BlogPosting",
                "@id": `${url}#article`,
                headline: post.title,
                description: post.excerpt,
                articleBody: post.body.join("\n\n"),
                datePublished: post.publishedAt,
                author: { "@type": "Person", name: post.authorName },
                image: absoluteUrl(post.cover),
                url,
                inLanguage: "pt-BR",
                isAccessibleForFree: true,
                disambiguatingDescription: "História de demonstração — comunidade local",
              },
            ],
          }}
        />
      ) : null}
      <PostArticleClient id={id} fallback={post} />
    </>
  );
}
