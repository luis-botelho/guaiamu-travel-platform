"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";

export function MascotWidget() {
  const pathname = usePathname();
  if (pathname.startsWith("/map") || pathname.startsWith("/experience/")) return null;

  return (
    <Link
      href="/itinerary"
      aria-label="Pedir dica ao Guaiamu"
      className="group fixed bottom-[82px] right-[max(1rem,calc(50%-15.5rem))] z-40 flex items-center gap-1 rounded-full bg-white p-1 pr-2.5 shadow-float ring-1 ring-guaiamu-blue/15 transition hover:-translate-y-0.5 active:scale-95 md:bottom-6 md:right-6"
    >
      <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-warm-sand">
        <GuaiamuMascot pose="navigator" size={40} animate label="Guaiamu navegador" />
        <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-mangrove-green" />
      </span>
      <span className="hidden font-display text-label-sm font-bold text-guaiamu-blue group-hover:block md:block">
        Dica do Guaiamu
      </span>
      <MessageCircle className="h-4 w-4 text-ocean-blue" />
    </Link>
  );
}
