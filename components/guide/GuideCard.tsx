import Link from "next/link";
import { ArrowRight, BadgeCheck, Star } from "lucide-react";
import type { Guide } from "@/lib/types";

export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <article className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-deep-navy/5">
      <Link href={`/guide/${guide.id}`} className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-ocean-blue/25">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={guide.image} alt={guide.name} className="h-full w-full object-cover" loading="lazy" />
        <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-mangrove-green text-white">
          <BadgeCheck className="h-3 w-3" />
        </span>
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <Link href={`/guide/${guide.id}`} className="truncate font-display text-label-lg font-bold text-deep-navy hover:text-guaiamu-blue">
            {guide.shortName}
          </Link>
          <span className="shrink-0 rounded-full bg-secondary-container px-2 py-0.5 font-display text-[9px] font-bold uppercase text-on-secondary-container">
            {guide.badges[0]}
          </span>
        </div>
        <p className="mt-0.5 truncate text-body-sm text-deep-navy/60">{guide.specialty}</p>
        <div className="mt-1 flex items-center gap-1 text-label-sm text-deep-navy/65">
          <Star className="h-3 w-3 fill-coral-ink text-coral-ink" />
          <span className="font-bold text-deep-navy">{guide.rating.toFixed(1)}</span>
          <span>· {guide.years} anos guiando</span>
        </div>
      </div>
      <Link
        href={`/guide/${guide.id}`}
        aria-label={`Ver roteiros de ${guide.shortName}`}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue transition active:scale-95"
      >
        <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  );
}
