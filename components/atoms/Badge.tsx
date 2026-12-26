import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "orange" | "teal" | "danger" | "warning" | "success" | "muted" | "ink";
  dot?: boolean;
}

export function Badge({
  tone = "orange",
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
    orange: "bg-surface-tint text-primary-deep border-primary/20",
    teal: "bg-teal-soft text-teal border-teal/20",
    danger: "bg-danger-soft text-danger border-danger/20",
    warning: "bg-warning-soft text-warning border-warning/25",
    success: "bg-success-soft text-success border-success/25",
    muted: "bg-cold-soft text-muted border-border-strong",
    ink: "bg-ink text-canvas border-ink",
  };

  const dots: Record<NonNullable<BadgeProps["tone"]>, string> = {
    orange: "bg-primary",
    teal: "bg-teal",
    danger: "bg-danger",
    warning: "bg-warning",
    success: "bg-success",
    muted: "bg-muted",
    ink: "bg-amber",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide whitespace-nowrap",
        tones[tone],
        className
      )}
      {...props}
    >
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full", dots[tone])} />}
      {children}
    </span>
  );
}
