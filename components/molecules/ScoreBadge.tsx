import { Flame, Snowflake, Sun } from "lucide-react";
import { type ScoreBand } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ScoreBadge({
  score,
  band,
  compact = false,
}: {
  score: number;
  band: ScoreBand;
  compact?: boolean;
}) {
  if (band === "Hot") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-full border border-danger/25 bg-danger-soft px-2.5 py-0.5 text-[11px] font-bold text-danger tabular shadow-[0_0_12px_-3px_rgba(220,38,38,0.28)]",
          compact && "px-2"
        )}
      >
        <Flame className="h-3 w-3 fill-danger/20" />
        {score} {!compact && "Hot"}
      </span>
    );
  }
  if (band === "Warm") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-full border border-primary/25 bg-surface-tint px-2.5 py-0.5 text-[11px] font-bold text-primary-deep tabular",
          compact && "px-2"
        )}
      >
        <Sun className="h-3 w-3" />
        {score} {!compact && "Warm"}
      </span>
    );
  }
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border-strong bg-cold-soft px-2.5 py-0.5 text-[11px] font-semibold text-cold tabular",
        compact && "px-2"
      )}
    >
      <Snowflake className="h-3 w-3" />
      {score} {!compact && "Cold"}
    </span>
  );
}
