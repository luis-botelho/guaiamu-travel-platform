import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXPERIENCES, getExperience, getGuide } from "@/lib/data";
import {
  JsonLd,
  absoluteUrl,
  breadcrumbNode,
  touristTripNode,
  websiteNode,
} from "@/components/seo/JsonLd";
import { ExperienceDetailClient } from "@/app/transport/page";

export function generateStaticParams() {
  return EXPERIENCES.map((experience) => ({ id: experience.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id: routeId } = await params;
  const experience = getExperience(routeId);
  if (!experience) return { title: "Experiência não encontrada", robots: { index: false, follow: false } };

  const url = absoluteUrl(`/experience/${encodeURIComponent(experience.id)}`);
  const price = `R$ ${experience.price.toFixed(2).replace(".", ",")}`;
  const description = `${experience.kicker}. ${experience.location}. Duração ${experience.duration}, ${price} por pessoa. Conteúdo de demonstração.`;

  return {
    title: experience.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: experience.title,
      description,
      url,
      type: "website",
      images: [absoluteUrl(experience.image)],
    },
    twitter: {
      card: "summary_large_image",
      title: experience.title,
      description,
      images: [absoluteUrl(experience.image)],
    },
  };
}

export default async function ExperiencePage({ params }: { params: Promise<{ id: string }> }) {
  const { id: routeId } = await params;
  const experience = getExperience(routeId);
  if (!experience) notFound();

  const guide = getGuide(experience.guideId);
  const displayExperience = {
    ...experience,
    badge: experience.badge ? "Selo de exemplo — não validado" : undefined,
    safety: [
      "Cadastur: número de exemplo — não validado",
      "Selo de embarcação: exemplo — não validado",
    ],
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
              { name: experience.title },
            ]),
            touristTripNode(experience, guide),
          ],
        }}
      />
      <ExperienceDetailClient experience={displayExperience} />
    </>
  );
}
