import type { Metadata } from "next";

/**
 * Layout servidor apenas para metadata: a página /community é Client Component
 * e não pode exportar `metadata` diretamente no Next.js 14.
 */
export const metadata: Metadata = {
  title: "Comunidade",
  description:
    "Cadernos da baía: histórias de guias e estabelecimentos ligadas a figurinhas e pontos do mapa em Angra dos Reis e Ilha Grande.",
  alternates: { canonical: "/community" },
};

export default function CommunityLayout({ children }: { children: React.ReactNode }) {
  return children;
}
