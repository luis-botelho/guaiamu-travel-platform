import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Pacotes da comunidade",
  description:
    "Vitrine de demonstração de pacotes e roteiros do caderno local: preços e guias ilustrativos, sem reserva ou pagamento real.",
  alternates: { canonical: absoluteUrl("/packages") },
  robots: { index: true, follow: true },
};

export default function PackagesLayout({ children }: { children: ReactNode }) {
  return children;
}
