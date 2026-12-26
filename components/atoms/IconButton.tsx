"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  size?: "sm" | "md";
  variant?: "ghost" | "surface" | "tint";
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    { label, size = "md", variant = "surface", className, type = "button", ...props },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        aria-label={label}
        title={label}
        className={cn(
          "inline-flex items-center justify-center rounded-[10px] transition-all duration-200 active:scale-[0.96] cursor-pointer disabled:opacity-50",
          size === "sm" ? "h-8 w-8" : "h-9 w-9",
          variant === "ghost" && "hover:bg-surface-tint text-muted hover:text-ink",
          variant === "surface" &&
            "bg-surface border border-border text-ink-soft hover:border-primary/40 hover:text-primary shadow-[var(--shadow-warm-sm)]",
          variant === "tint" &&
            "bg-surface-tint text-primary hover:bg-peach/60",
          className
        )}
        {...props}
      />
    );
  }
);
IconButton.displayName = "IconButton";
