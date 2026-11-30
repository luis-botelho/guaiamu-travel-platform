"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

type TabItem = { id: string; label: string; count?: number };

/**
 * Abas do guia no cliente: o build estático do Pages não renderiza searchParams
 * no servidor, então a seleção vem da URL após a hidratação.
 */
export function GuideTabs({ guideId, tabs }: { guideId: string; tabs: TabItem[] }) {
  const params = useSearchParams();
  const requested = params.get("tab");
  const active = requested && tabs.some((tab) => tab.id === requested) ? requested : "experiencias";

  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-guide-tab]").forEach((panel) => {
      panel.hidden = panel.dataset.guideTab !== active;
    });
  }, [active]);

  return (
    <div className="mt-5 flex gap-1 overflow-x-auto border-b border-coastal-line px-4 no-scrollbar" role="tablist" aria-label="Seções do guia">
      {tabs.map((tab) => (
        <Link
          key={tab.id}
          href={`/guide/${guideId}?tab=${tab.id}`}
          scroll={false}
          role="tab"
          aria-selected={active === tab.id}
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
    </div>
  );
}
