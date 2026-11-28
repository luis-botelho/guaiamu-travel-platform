import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  hint?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, icon, hint, className, id, ...props }, ref) => {
    return (
      <div className="w-full">
        {label ? (
          <label htmlFor={id} className="mb-1.5 block font-display text-label-md font-bold text-deep-navy">
            {label}
          </label>
        ) : null}
        <div className="relative">
          {icon ? (
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-guaiamu-blue">
              {icon}
            </span>
          ) : null}
          <input
            ref={ref}
            id={id}
            className={cn("guaiamu-input", Boolean(icon) && "pl-11", className)}
            {...props}
          />
        </div>
        {hint ? <p className="mt-1.5 text-label-sm text-deep-navy/50">{hint}</p> : null}
      </div>
    );
  },
);
Input.displayName = "Input";
