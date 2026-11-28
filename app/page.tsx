import type { Metadata } from "next";
import { HomeScreen } from "@/components/home/HomeScreen";

export const metadata: Metadata = {
  title: "Explorar Angra dos Reis & Ilha Grande",
};

export default function HomePage() {
  return <HomeScreen />;
}
