import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Mapa vivo",
  description:
    "Mapa ilustrativo da Baía de Ilha Grande com histórias, guias e pontos do caderno local. Dados de demonstração, sem validação oficial.",
  alternates: { canonical: absoluteUrl("/map") },
  robots: { index: true, follow: true },
};

export default function MapLayout({ children }: { children: ReactNode }) {
  return children;
}
