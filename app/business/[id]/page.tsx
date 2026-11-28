import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CREATORS, getCreator } from "@/lib/data";
import { BusinessProfile } from "@/components/community/BusinessProfile";

export function generateStaticParams() {
  return CREATORS.filter((creator) => creator.kind !== "guia").map((creator) => ({ id: creator.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const creator = getCreator(decodeURIComponent(params.id));
  if (!creator) return { title: "Perfil não encontrado · Guaiamu" };
  return { title: `${creator.name} · Guaiamu`, description: creator.tagline };
}

export default function BusinessPage({ params }: { params: { id: string } }) {
  const creator = getCreator(decodeURIComponent(params.id));
  if (!creator || creator.kind === "guia") notFound();
  return <BusinessProfile creator={creator} />;
}
