import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function SectionHeader({
  kicker,
  title,
  actionLabel,
  actionHref,
  onAction,
  className,
}: {
  kicker?: string;
  title: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  className?: string;
}) {
  const action = actionLabel ? (
    actionHref ? (
      <Link href={actionHref} className="inline-flex items-center gap-0.5 font-display text-label-md font-bold text-guaiamu-blue hover:underline">
        {actionLabel}
        <ChevronRight className="h-4 w-4" />
      </Link>
    ) : (
      <button onClick={onAction} className="inline-flex items-center gap-0.5 font-display text-label-md font-bold text-guaiamu-blue hover:underline">
        {actionLabel}
        <ChevronRight className="h-4 w-4" />
      </button>
    )
  ) : null;

  return (
    <div className={cn("flex items-end justify-between gap-3", className)}>
      <div>
        {kicker ? <span className="guaiamu-kicker">{kicker}</span> : null}
        <h2 className="font-display text-headline-md font-bold text-deep-navy">{title}</h2>
      </div>
      {action}
    </div>
  );
}
