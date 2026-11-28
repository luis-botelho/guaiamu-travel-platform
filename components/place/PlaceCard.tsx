import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Place } from "@/lib/types";
import { SaveButton } from "@/components/ui/SaveButton";

export function PlaceCard({ place, compact = false }: { place: Place; compact?: boolean }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-white ring-1 ring-deep-navy/5">
      <Link href={`/map?place=${place.id}`} className="block">
        <div className={compact ? "aspect-[4/3]" : "aspect-square"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={place.image} alt={place.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
        </div>
        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 font-display text-label-sm font-bold text-deep-navy backdrop-blur-md">
          <MapPin className="h-3 w-3 text-guaiamu-blue" />
          {place.distance}
        </span>
        <div className="p-3">
          <h3 className="truncate font-display text-label-lg font-bold text-deep-navy">{place.name}</h3>
          <p className="truncate text-body-sm text-deep-navy/55">{place.subtitle}</p>
        </div>
      </Link>
      <SaveButton id={place.id} variant="bookmark" className="absolute right-2 top-2 h-7 w-7" />
    </article>
  );
}
