"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { IMG } from "@/lib/data";

export function MascotWidget() {
  const pathname = usePathname();
  if (pathname.startsWith("/map") || pathname.startsWith("/experience/")) return null;

  return (
    <Link
      href="/itinerary"
      aria-label="Pedir dica ao Guaiamu"
      className="group fixed bottom-[82px] right-[max(1rem,calc(50%-15.5rem))] z-40 flex items-center gap-1 rounded-full bg-white p-1 pr-2.5 shadow-float ring-1 ring-guaiamu-blue/15 transition active:scale-95"
    >
      <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-warm-sand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG.mascot} alt="Guaiamu companheiro" className="h-full w-full object-cover" />
        <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-mangrove-green" />
      </span>
      <span className="hidden font-display text-label-sm font-bold text-guaiamu-blue group-hover:block">
        Dica do Guaiamu
      </span>
      <MessageCircle className="h-4 w-4 text-ocean-blue" />
    </Link>
  );
}
