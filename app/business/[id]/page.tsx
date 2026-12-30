import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CREATORS, getCreator } from "@/lib/data";
import { BusinessProfile } from "@/components/community/BusinessProfile";
import { JsonLd, absoluteUrl, breadcrumbNode, businessNode, websiteNode } from "@/components/seo/JsonLd";

/** Rotas com acento chegam codificadas; decodifica com segurança e sem dupla conversão. */
function decodeId(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function generateStaticParams() {
  return CREATORS.filter((creator) => creator.kind !== "guia").map((creator) => ({ id: creator.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id: routeId } = await params;
  const creator = getCreator(decodeId(routeId));
  if (!creator || creator.kind === "guia") {
    return { title: "Perfil não encontrado", robots: { index: false, follow: false } };
  }

  const url = absoluteUrl(`/business/${encodeURIComponent(creator.id)}`);
  const description = `${creator.name} em ${creator.location}. ${creator.tagline} Conteúdo de demonstração.`;

  return {
    title: creator.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: creator.name,
      description,
      url,
      type: "website",
      images: [absoluteUrl(creator.cover)],
    },
    twitter: {
      card: "summary_large_image",
      title: creator.name,
      description,
      images: [absoluteUrl(creator.cover)],
    },
  };
}

export default async function BusinessPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: routeId } = await params;
  const creator = getCreator(decodeId(routeId));
  if (!creator || creator.kind === "guia") notFound();

  const displayCreator = {
    ...creator,
    verified: false,
    badges: creator.badges.map((badge) =>
      /cadastur|marinha|homologad|capitania/i.test(badge) ? "Selo de exemplo — não validado" : badge,
    ),
  };

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            websiteNode(),
            breadcrumbNode([
              { name: "Início", path: "/" },
              { name: "Comunidade", path: "/community" },
              { name: creator.name },
            ]),
            businessNode(creator),
          ],
        }}
      />
      <BusinessProfile creator={displayCreator} />
    </>
  );
}
