"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Anchor, BookOpen, Compass, Luggage, Map, MessageCircle, Package, PenLine, ShieldCheck, Sparkles, User } from "lucide-react";
import { IMG } from "@/lib/data";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Explorar", icon: Compass },
  { href: "/map", label: "Mapa", icon: Map },
  { href: "/itinerary", label: "Roteiro", icon: Luggage },
  { href: "/feed", label: "Histórias", icon: BookOpen },
  { href: "/community", label: "Comunidade", icon: PenLine },
  { href: "/packages", label: "Pacotes", icon: Package },
  { href: "/messages", label: "Mensagens", icon: MessageCircle },
  { href: "/profile", label: "Perfil", icon: User },
] as const;

export function SideNav() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-deep-navy/10 bg-white px-4 py-5 shadow-[8px_0_32px_-16px_rgba(16,31,89,0.25)] md:flex">
      <Link href="/" className="flex items-center gap-3 px-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG.logo} alt="Guaiamu" className="h-11 w-11 rounded-2xl object-cover shadow-card" />
        <span>
          <span className="block font-display text-headline-sm font-extrabold leading-none text-deep-navy">Guaiamu</span>
          <span className="mt-1 block font-display text-label-sm font-bold uppercase tracking-[0.16em] text-guaiamu-blue">
            Costa Verde
          </span>
        </span>
      </Link>

      <nav aria-label="Navegação principal desktop" className="mt-9 space-y-1.5">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-12 items-center gap-3 rounded-2xl px-4 text-label-lg font-bold transition",
                active
                  ? "bg-primary-soft text-guaiamu-blue shadow-sm"
                  : "text-deep-navy/65 hover:bg-coastal-mist hover:text-deep-navy",
              )}
            >
              <Icon className={cn("h-5 w-5", active ? "text-guaiamu-blue" : "text-guaiamu-blue")} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 rounded-3xl bg-gradient-to-br from-primary-soft to-coastal-surface p-4">
        <GuaiamuMascot pose="welcome" size={84} animate label="Guaiamu, seu companheiro de viagem" className="mx-auto block" />
        <p className="mt-2 text-center font-display text-label-lg font-bold text-deep-navy">Bora navegar?</p>
        <p className="mt-1 text-center text-body-sm leading-snug text-deep-navy/70">
          Tenho dicas de maré, praias secretas e boas caminhadas.
        </p>
        <Link href="/itinerary" className="guaiamu-primary mt-4 w-full !h-10 !text-label-md">
          <Sparkles className="h-4 w-4" />
          Ver meu roteiro
        </Link>
      </div>

      <div className="mt-auto space-y-2 border-t border-coastal-line pt-4">
        <Link
          href="/transport"
          className="flex min-h-11 items-center gap-3 rounded-2xl px-3 py-2 text-label-md font-bold text-deep-navy/70 transition hover:bg-coastal-mist focus-visible:ring-2 focus-visible:ring-guaiamu-blue"
        >
          <Anchor className="h-4 w-4 text-guaiamu-blue" />
          Travessias e horários
        </Link>
        <Link
          href="/business/dashboard"
          className="flex min-h-11 items-center gap-3 rounded-2xl px-3 py-2 text-label-md font-bold text-deep-navy/70 transition hover:bg-coastal-mist focus-visible:ring-2 focus-visible:ring-guaiamu-blue"
        >
          <ShieldCheck className="h-4 w-4 text-green-ink" />
          Área do operador
        </Link>
        <p className="px-3 pt-2 text-label-sm text-deep-navy/65">Angra dos Reis · Ilha Grande</p>
      </div>
    </aside>
  );
}
