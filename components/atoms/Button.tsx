"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "teal" | "danger" | "dark";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => {
    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary:
        "bg-primary text-white border border-primary-deep/20 hover:bg-primary-deep shadow-[var(--shadow-warm-sm)]",
      dark:
        "bg-ink text-canvas border border-ink hover:bg-ink-soft shadow-[var(--shadow-warm-sm)]",
      secondary:
        "bg-surface text-ink border border-border-strong hover:bg-surface-tint hover:border-ink/30 shadow-[var(--shadow-warm-sm)]",
      ghost:
        "bg-transparent text-ink-soft hover:bg-surface-tint hover:text-ink border border-transparent",
      teal:
        "bg-teal text-white border border-teal/20 hover:brightness-105 shadow-[var(--shadow-warm-sm)]",
      danger:
        "bg-danger-soft text-danger border border-danger/20 hover:bg-danger hover:text-white",
    };

    const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
      sm: "h-8 px-3.5 text-xs gap-1.5 rounded-[8px]",
      md: "h-10 px-4 text-[13.5px] gap-2 rounded-[8px]",
      lg: "h-12 px-6 text-[14.5px] gap-2 rounded-[8px]",
    };

    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center font-medium tracking-[-0.005em] transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
