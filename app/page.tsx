import type { Metadata } from "next";
import { HomeScreen } from "@/components/home/HomeScreen";

export const metadata: Metadata = {
  title: "Três respostas antes do cais",
  description:
    "Caderno de bordo da Baía da Ilha Grande: saída, travessia e maré ilustrativas, com caminho para o mapa e para a comunidade.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomeScreen />;
}
