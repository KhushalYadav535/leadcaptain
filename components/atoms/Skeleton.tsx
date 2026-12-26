import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-[10px] bg-gradient-to-r from-surface-sand via-surface-tint to-surface-sand",
        className
      )}
    />
  );
}
