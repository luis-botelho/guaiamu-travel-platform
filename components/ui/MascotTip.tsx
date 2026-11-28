import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";
import type { MascotPose } from "@/lib/types";
import { cn } from "@/lib/utils";

export function MascotTip({
  title = "Dica do Guaiamu · Companheiro",
  text = "“Bora explorar o paraíso? Hoje o mar tá perfeito e separei as melhores enseadas pra você!”",
  actionLabel = "Ver roteiro do dia",
  actionHref = "/itinerary",
  pose = "explorer",
  animate = true,
  className,
}: {
  title?: string;
  text?: string;
  actionLabel?: string;
  actionHref?: string;
  pose?: MascotPose;
  animate?: boolean;
  className?: string;
}) {
  return (
    <section className={cn("flex items-center gap-3 rounded-2xl bg-warm-sand p-3 ring-1 ring-coral/15", className)}>
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/70">
        <GuaiamuMascot pose={pose} size={64} animate={animate} label={`Mascote Guaiamu — ${pose}`} />
      </div>
      <div className="min-w-0 flex-1">
        <span className="flex items-center gap-1 font-display text-label-sm font-bold uppercase tracking-wide text-coral">
          <Sparkles className="h-3 w-3" />
          {title}
        </span>
        <p className="mt-1 text-body-sm leading-snug text-deep-navy/80">{text}</p>
        <Link href={actionHref} className="mt-1.5 inline-flex items-center gap-1 font-display text-label-md font-bold text-guaiamu-blue hover:underline">
          {actionLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
