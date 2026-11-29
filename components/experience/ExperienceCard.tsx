import Link from "next/link";
import { ArrowUpRight, Clock, Star } from "lucide-react";
import type { Experience } from "@/lib/types";
import { formatBRL } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { SaveButton } from "@/components/ui/SaveButton";

export function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <article className="guaiamu-card relative overflow-hidden transition hover:-translate-y-0.5 hover:shadow-float">
      <Link href={`/experience/${experience.id}`} className="relative block aspect-[4/3] overflow-hidden bg-coastal-mist">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={experience.image}
          alt={experience.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-deep-navy/70 to-transparent" />
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-deep-navy/65 px-2.5 py-1 font-display text-label-sm font-semibold text-white backdrop-blur-md">
          <Clock className="h-3.5 w-3.5" />
          {experience.duration}
        </span>
      </Link>

      {experience.badge ? (
        <Badge tone={experience.badgeTone ?? "blue"} className="absolute left-3 top-3 shadow-md">
          {experience.badge}
        </Badge>
      ) : null}
      <SaveButton id={experience.id} className="absolute right-3 top-3" />

      <div className="p-4">
        <span className="guaiamu-kicker">{experience.location}</span>
        <Link href={`/experience/${experience.id}`}>
          <h3 className="mt-1 line-clamp-2 font-display text-headline-sm font-bold leading-snug text-deep-navy hover:text-guaiamu-blue">
            {experience.title}
          </h3>
        </Link>
        <div className="mt-2 flex items-center gap-1.5 text-body-sm text-deep-navy/60">
          <Star className="h-3.5 w-3.5 fill-coral-ink text-coral-ink" />
          <span className="font-display font-bold text-deep-navy">{experience.rating.toFixed(2)}</span>
          <span>({experience.reviews})</span>
          <span className="mx-1 text-deep-navy/65">•</span>
          <span className="truncate">Até {experience.vessel.capacity} pessoas</span>
        </div>

        <div className="mt-3 flex items-end justify-between gap-3 border-t border-coastal-line pt-3">
          <div>
            <span className="block font-display text-label-sm text-deep-navy/65">A partir de</span>
            <span className="font-display text-headline-sm font-extrabold text-guaiamu-blue">{formatBRL(experience.price)}</span>
            <span className="text-label-sm text-deep-navy/65"> / pessoa</span>
          </div>
          <Link
            href={`/experience/${experience.id}`}
            className="inline-flex h-10 items-center gap-1 rounded-full bg-guaiamu-blue px-4 font-display text-label-md font-bold text-white shadow-float transition active:scale-95"
          >
            Reservar
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
