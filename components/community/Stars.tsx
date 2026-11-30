import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stars({
  value,
  size = 14,
  showValue = false,
  className,
}: {
  value: number;
  size?: number;
  showValue?: boolean;
  className?: string;
}) {
  return (
    <span role="img" className={cn("inline-flex items-center gap-0.5", className)} aria-label={`Nota ${value.toFixed(1)} de 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          style={{ width: size, height: size }}
          className={star <= Math.round(value) ? "fill-coral-ink text-coral-ink" : "text-deep-navy/65"}
        />
      ))}
      {showValue ? <span className="ml-1 font-display text-label-sm font-bold text-deep-navy">{value.toFixed(1)}</span> : null}
    </span>
  );
}
