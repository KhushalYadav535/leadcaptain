import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Tooltip({
  text,
  children,
  className,
}: {
  text: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("group relative inline-flex", className)}>
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-9 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-[8px] bg-ink px-2.5 py-1 text-[11px] font-medium text-canvas opacity-0 shadow-[var(--shadow-warm-md)] transition-all duration-150 group-hover:-top-10 group-hover:opacity-100"
      >
        {text}
      </span>
    </span>
  );
}
