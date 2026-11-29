import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Como chegar",
  description:
    "Comparador ilustrativo de travessias para Ilha Grande: operadores, tarifas e horários são exemplos não validados.",
  alternates: { canonical: absoluteUrl("/transport") },
  robots: { index: true, follow: true },
};

export default function TransportLayout({ children }: { children: ReactNode }) {
  return children;
}
