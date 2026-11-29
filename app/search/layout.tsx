import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Busca",
  description: "Busque passeios, guias e lugares da Baía da Ilha Grande.",
  robots: { index: false, follow: false },
};

export default function SearchLayout({ children }: { children: React.ReactNode }) {
  return children;
}
