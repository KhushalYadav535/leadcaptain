"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function FunnelStep({
  label,
  count,
  maxCount,
  rate,
  tone = "orange",
  index = 0,
}: {
  label: string;
  count: number;
  maxCount: number;
  rate: number;
  tone?: "orange" | "amber" | "teal";
  index?: number;
}) {
  const widthPct = Math.max(10, Math.round((count / Math.max(1, maxCount)) * 100));
  const bg = {
    orange: "bg-accent-gradient",
    amber: "bg-gradient-to-r from-amber to-peach",
    teal: "bg-gradient-to-r from-teal to-teal-bright",
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-ink">{label}</span>
        <div className="flex items-center gap-2 tabular">
          <span className="font-display font-bold text-ink">{count}</span>
          <span className="rounded-full bg-surface-tint px-2 py-0.5 text-[10px] font-semibold text-primary-deep">
            {rate}%
          </span>
        </div>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-surface-sand">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${widthPct}%` }}
          transition={{
            duration: 0.7,
            delay: index * 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={cn("h-full rounded-full", bg[tone])}
        />
      </div>
    </div>
  );
}
