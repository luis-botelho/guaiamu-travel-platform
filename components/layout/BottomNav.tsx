"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Compass,
  Luggage,
  Map,
  MessageCircle,
  MoreHorizontal,
  Package,
  ShieldCheck,
  User,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/", label: "Explorar", icon: Compass },
  { href: "/map", label: "Mapa", icon: Map },
  { href: "/itinerary", label: "Roteiro", icon: Luggage },
  { href: "/community", label: "Comunidade", icon: Users },
] as const;

// Todos os destinos existem hoje: sem entradas "em breve" na navegação.
const MORE_ITEMS = [
  { href: "/feed", label: "Histórias", note: "Feed da comunidade", icon: BookOpen },
  { href: "/packages", label: "Pacotes", note: "Pacotes dos guias", icon: Package },
  { href: "/messages", label: "Mensagens", note: "Conversas com guias", icon: MessageCircle },
  { href: "/profile", label: "Perfil", note: "Sua conta Guaiamu", icon: User },
  { href: "/business/dashboard", label: "Área do operador", note: "Painel do negócio", icon: ShieldCheck },
] as const;

function isActive(href: string, pathname: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function BottomNav() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = React.useState(false);
  const navRef = React.useRef<HTMLElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const moreButtonRef = React.useRef<HTMLButtonElement>(null);

  const communityActive = isActive("/community", pathname) || pathname.startsWith("/post/");
  const moreActive = MORE_ITEMS.some((item) => isActive(item.href, pathname));

  React.useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!moreOpen) return;
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMoreOpen(false);
        moreButtonRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setMoreOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [moreOpen]);

  return (
    <nav
      ref={navRef}
      aria-label="Navegação principal mobile"
      className="fixed bottom-0 left-1/2 z-50 w-full max-w-md -translate-x-1/2 border-t border-deep-navy/5 bg-white/95 pb-safe shadow-nav backdrop-blur-xl md:hidden"
    >
      <div
        id="bottom-nav-mais"
        ref={panelRef}
        hidden={!moreOpen}
        className="absolute bottom-full left-0 right-0 rounded-t-3xl border border-b-0 border-deep-navy/10 bg-white px-4 pb-4 pt-3 shadow-nav"
      >
        <div className="mb-3 flex items-center justify-between">
          <p className="text-label-md font-bold text-deep-navy">Mais opções</p>
          <button
            type="button"
            aria-label="Fechar menu Mais"
            onClick={() => {
              setMoreOpen(false);
              moreButtonRef.current?.focus();
            }}
            className="flex h-11 w-11 items-center justify-center rounded-full text-deep-navy/65 transition hover:bg-coastal-mist focus-visible:ring-2 focus-visible:ring-guaiamu-blue"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <ul className="grid grid-cols-2 gap-2">
          {MORE_ITEMS.map((item, index) => {
            const active = isActive(item.href, pathname);
            return (
              <li key={item.href} className={cn(index === MORE_ITEMS.length - 1 && "col-span-2")}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMoreOpen(false)}
                  className={cn(
                    "flex min-h-11 h-full items-center gap-2.5 rounded-2xl border p-3 transition focus-visible:ring-2 focus-visible:ring-guaiamu-blue",
                    active ? "border-guaiamu-blue bg-primary-soft" : "border-coastal-line bg-white hover:bg-coastal-mist",
                  )}
                >
                  <item.icon className={cn("h-5 w-5 shrink-0", active ? "text-guaiamu-blue" : "text-guaiamu-blue/70")} />
                  <span className="min-w-0">
                    <span className="block text-label-md font-bold text-deep-navy">{item.label}</span>
                    <span className="block truncate text-label-sm text-deep-navy/65">{item.note}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <ul className="grid h-16 grid-cols-5">
        {ITEMS.map((item) => {
          const active = item.href === "/community" ? communityActive : isActive(item.href, pathname);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-11 h-full flex-col items-center justify-center gap-1 transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-guaiamu-blue",
                  active ? "text-guaiamu-blue" : "text-deep-navy/65 hover:text-deep-navy",
                )}
              >
                <item.icon
                  className={cn("h-[21px] w-[21px]", active && "drop-shadow-[0_4px_8px_rgba(9,105,218,0.3)]")}
                  strokeWidth={active ? 2.4 : 1.9}
                />
                <span className={cn("text-[11px]", active ? "font-bold" : "font-medium")}>{item.label}</span>
              </Link>
            </li>
          );
        })}
        <li>
          <button
            ref={moreButtonRef}
            type="button"
            aria-label="Mais opções de navegação"
            aria-controls="bottom-nav-mais"
            aria-expanded={moreOpen}
            aria-current={moreActive ? "page" : undefined}
            onClick={() => setMoreOpen((open) => !open)}
            className={cn(
              "flex min-h-11 h-full w-full flex-col items-center justify-center gap-1 transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-guaiamu-blue",
              moreOpen || moreActive ? "text-guaiamu-blue" : "text-deep-navy/65 hover:text-deep-navy",
            )}
          >
            <MoreHorizontal
              className={cn("h-[21px] w-[21px]", (moreOpen || moreActive) && "drop-shadow-[0_4px_8px_rgba(9,105,218,0.3)]")}
              strokeWidth={moreOpen || moreActive ? 2.4 : 1.9}
            />
            <span className={cn("text-[11px]", moreOpen || moreActive ? "font-bold" : "font-medium")}>Mais</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
