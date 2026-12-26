"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "h-10 w-full rounded-[10px] border border-border-strong bg-surface px-3.5 text-sm text-ink placeholder:text-muted/80 transition-all duration-200 hover:border-primary/40 focus:border-primary focus:outline-none focus:ring-3 focus:ring-primary/15",
        className
      )}
      {...props}
    />
  );
});
Input.displayName = "Input";
