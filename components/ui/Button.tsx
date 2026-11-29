import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "coral" | "soft" | "ghost";
type Size = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-guaiamu-blue text-white shadow-float hover:bg-[#0757B4] active:scale-[0.98]",
  secondary:
    "border border-guaiamu-blue/25 bg-white text-guaiamu-blue hover:bg-primary-soft active:scale-[0.98]",
  coral:
    "bg-coral text-deep-navy shadow-[0_10px_24px_-8px_rgba(255,135,92,0.65)] hover:bg-[#ef7449] active:scale-[0.98]",
  soft: "bg-primary-soft text-guaiamu-blue hover:bg-[#dbe8ff] active:scale-[0.98]",
  ghost: "bg-transparent text-guaiamu-blue hover:bg-primary-soft/60",
};

const sizes: Record<Size, string> = {
  sm: "min-h-11 rounded-full px-3.5 text-label-md",
  md: "min-h-11 rounded-full px-4 text-label-lg",
  lg: "min-h-12 rounded-full px-5 text-label-lg",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  fullWidth,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 font-bold transition-all disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    />
  );
}
