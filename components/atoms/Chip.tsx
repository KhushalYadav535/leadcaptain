import { type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  tone?: "default" | "orange" | "teal";
}

export function Chip({
  active = false,
  tone = "default",
  className,
  type = "button",
  ...props
}: ChipProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap",
        !active &&
          "bg-surface border-border-strong text-ink-soft hover:border-primary/40 hover:bg-surface-tint",
        active &&
          tone === "default" &&
          "bg-ink border-ink text-canvas shadow-[var(--shadow-warm-sm)]",
        active &&
          tone === "orange" &&
          "bg-accent-gradient border-primary/20 text-white shadow-[var(--shadow-glow-orange)]",
        active &&
          tone === "teal" &&
          "bg-teal border-teal text-white shadow-[var(--shadow-glow-teal)]",
        className
      )}
      {...props}
    />
  );
}
