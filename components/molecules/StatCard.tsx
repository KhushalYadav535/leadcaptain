"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface StatCardProps {
  label: string;
  value: ReactNode;
  sublabel?: string;
  trend?: string;
  trendTone?: "teal" | "orange" | "danger";
  icon: ReactNode;
  accent?: "orange" | "teal" | "amber" | "ink";
  index?: number;
}

export function StatCard({
  label,
  value,
  sublabel,
  trend,
  trendTone = "teal",
  icon,
  accent = "orange",
  index = 0,
}: StatCardProps) {
  const iconWrap = {
    orange: "bg-surface-tint text-primary border-primary/20",
    teal: "bg-teal-soft text-teal border-teal/20",
    amber: "bg-amber-soft text-warning border-warning/25",
    ink: "bg-surface-sand text-ink border-border-strong",
  };

  return (
      <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.38,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-warm-sm)] transition-colors hover:border-border-strong"
    >
      <div className="relative flex items-start justify-between gap-3">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
          {label}
        </span>
        <span
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border",
            iconWrap[accent]
          )}
        >
          {icon}
        </span>
      </div>
      <div className="relative mt-4 font-display text-[26px] font-semibold tracking-[-0.03em] tabular text-ink leading-none">
        {value}
      </div>
      {(sublabel || trend) && (
        <div className="relative mt-3 flex items-center gap-2 text-xs">
          {trend && (
            <span
              className={cn(
                "rounded-[5px] px-2 py-0.5 text-[11px] font-medium",
                trendTone === "teal" && "bg-teal-soft text-teal",
                trendTone === "orange" && "bg-surface-tint text-primary-deep",
                trendTone === "danger" && "bg-danger-soft text-danger"
              )}
            >
              {trend}
            </span>
          )}
          {sublabel && <span className="text-muted truncate">{sublabel}</span>}
        </div>
      )}
    </motion.div>
  );
}
