"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Luggage, Map, User, Camera } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/", label: "Explorar", icon: Compass },
  { href: "/map", label: "Mapa", icon: Map },
  { href: "/itinerary", label: "Roteiro", icon: Luggage },
  { href: "/feed", label: "Feed", icon: Camera },
  { href: "/profile", label: "Perfil", icon: User },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed bottom-0 left-1/2 z-50 w-full max-w-md -translate-x-1/2 border-t border-deep-navy/5 bg-white/95 pb-safe shadow-nav backdrop-blur-xl md:hidden"
    >
      <ul className="grid h-16 grid-cols-5">
        {ITEMS.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-full flex-col items-center justify-center gap-1 transition-colors",
                  active ? "text-guaiamu-blue" : "text-deep-navy/45 hover:text-deep-navy/70",
                )}
              >
                <item.icon
                  className={cn("h-[21px] w-[21px]", active && "drop-shadow-[0_4px_8px_rgba(9,105,218,0.3)]")}
                  strokeWidth={active ? 2.4 : 1.9}
                />
                <span className={cn("font-display text-[10px]", active ? "font-bold" : "font-medium")}>
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
