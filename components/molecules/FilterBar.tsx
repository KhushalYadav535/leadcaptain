"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function FilterBar({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2.5 rounded-[14px] border border-border bg-surface p-3 shadow-[var(--shadow-warm-sm)]",
        className
      )}
    >
      {children}
    </div>
  );
}
