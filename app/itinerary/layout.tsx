import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meu roteiro",
  description: "Seu roteiro de viagem pela Baía da Ilha Grande.",
  robots: { index: false, follow: false },
};

export default function ItineraryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
