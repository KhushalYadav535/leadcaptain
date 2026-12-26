"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TOKENS } from "@/lib/tokens";
import { cn } from "@/lib/utils";

export interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
  className?: string;
}

export function ScoreRing({
  score,
  size = 56,
  strokeWidth = 5,
  showLabel = false,
  className,
}: ScoreRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const [display, setDisplay] = useState(clamped);

  useEffect(() => {
    setDisplay(clamped);
  }, [clamped]);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;

  const isHot = clamped >= 76;
  const isWarm = clamped >= 48 && clamped < 76;
  const strokeColor = isHot
    ? TOKENS.color.danger
    : isWarm
    ? TOKENS.color.primary
    : TOKENS.color.cold;

  const bandText = isHot ? "Hot" : isWarm ? "Warm" : "Cold";

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
      aria-label={`Lead score ${clamped} out of 100 (${bandText})`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={TOKENS.color.surfaceSand}
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={cn(
            "font-display font-extrabold tabular leading-none text-ink",
            size >= 84 ? "text-2xl" : size >= 64 ? "text-lg" : "text-sm"
          )}
        >
          {display}
        </span>
        {showLabel && (
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
            {bandText}
          </span>
        )}
      </div>
    </div>
  );
}
