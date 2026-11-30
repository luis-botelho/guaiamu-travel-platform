"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type TabItem = { id: string; label: string; count?: number };

/**
 * A navegação precisa existir no HTML: useSearchParams faria o build estático
 * abandonar o SSR desta parte. A seção ativa é lida da URL após a hidratação.
 */
export function GuideTabs({ guideId, tabs }: { guideId: string; tabs: TabItem[] }) {
  const [active, setActive] = useState("experiencias");

  useEffect(() => {
    const sync = () => {
      const requested = new URLSearchParams(window.location.search).get("tab");
      setActive(requested && tabs.some((tab) => tab.id === requested) ? requested : "experiencias");
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [tabs]);

  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-guide-tab]").forEach((panel) => {
      panel.hidden = panel.dataset.guideTab !== active;
    });
  }, [active]);

  return (
    <nav aria-label="Seções do guia" className="mt-5 flex gap-1 overflow-x-auto border-b border-coastal-line px-4 no-scrollbar">
      {tabs.map((tab) => (
        <Link
          key={tab.id}
          href={`/guide/${guideId}?tab=${tab.id}`}
          scroll={false}
          aria-current={active === tab.id ? "page" : undefined}
          onClick={() => setActive(tab.id)}
          className={cn(
            "relative shrink-0 px-3 pb-3 font-display text-label-md font-bold transition-colors",
            active === tab.id ? "text-guaiamu-blue" : "text-deep-navy/65 hover:text-deep-navy/70",
          )}
        >
          {tab.label}
          {tab.count !== undefined ? ` (${tab.count})` : null}
          {active === tab.id ? <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-guaiamu-blue" /> : null}
        </Link>
      ))}
    </nav>
  );
}
