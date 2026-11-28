import * as React from "react";
import { cn } from "@/lib/utils";

type Tone = "blue" | "navy" | "ocean" | "sand" | "coral" | "green" | "glass";

const tones: Record<Tone, string> = {
  blue: "bg-guaiamu-blue text-white",
  navy: "bg-deep-navy text-white",
  ocean: "bg-ocean-blue/20 text-guaiamu-blue",
  sand: "bg-warm-sand text-deep-navy",
  coral: "bg-coral text-white",
  green: "bg-mangrove-green text-white",
  glass: "bg-white/90 text-deep-navy backdrop-blur-md shadow-sm",
};

export function Badge({
  tone = "blue",
  icon,
  className,
  children,
}: {
  tone?: Tone;
  icon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-display text-label-sm font-bold leading-none",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
