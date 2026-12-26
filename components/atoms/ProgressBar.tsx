"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ProgressBarProps {
  value: number; // 0..100
  tone?: "orange" | "teal" | "danger" | "ink";
  height?: "sm" | "md";
  className?: string;
}

export function ProgressBar({
  value,
  tone = "orange",
  height = "md",
  className,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const barClasses = {
    orange: "bg-accent-gradient",
    teal: "bg-teal",
    danger: "bg-danger",
    ink: "bg-ink",
  };

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-full bg-surface-sand",
        height === "sm" ? "h-1.5" : "h-2.5",
        className
      )}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={cn("h-full rounded-full", barClasses[tone])}
      />
    </div>
  );
}
