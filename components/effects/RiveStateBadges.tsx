"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Rive-inspired interactive SVG state-machine indicators
 * (zero remote .riv dependencies; pure spring-driven vector states).
 */
export function LiveRadarDot({
  tone = "teal",
  className,
}: {
  tone?: "teal" | "orange" | "danger";
  className?: string;
}) {
  const ring =
    tone === "teal"
      ? "bg-teal"
      : tone === "danger"
      ? "bg-danger"
      : "bg-primary";

  return (
    <span className={cn("relative inline-flex h-2.5 w-2.5", className)}>
      <span
        className={cn(
          "animate-radar absolute inline-flex h-full w-full rounded-full opacity-75",
          ring
        )}
      />
      <span className={cn("relative inline-flex h-2.5 w-2.5 rounded-full", ring)} />
    </span>
  );
}

export function NeuralScoreStateBadge({
  active,
  className,
}: {
  active: boolean;
  className?: string;
}) {
  return (
    <motion.svg
      viewBox="0 0 36 36"
      className={cn("h-6 w-6", className)}
      animate={active ? { rotate: 360 } : { rotate: 0 }}
      transition={
        active
          ? { duration: 1.6, repeat: Infinity, ease: "linear" }
          : { duration: 0.4 }
      }
      aria-hidden="true"
    >
      <circle
        cx="18"
        cy="18"
        r="14"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="3"
      />
      <motion.circle
        cx="18"
        cy="18"
        r="14"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="24 64"
        animate={active ? { strokeDashoffset: [0, -88] } : { strokeDashoffset: 0 }}
        transition={
          active
            ? { duration: 1.2, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.3 }
        }
      />
      <motion.circle
        cx="18"
        cy="18"
        r="4"
        fill="currentColor"
        animate={active ? { scale: [1, 1.35, 1] } : { scale: 1 }}
        transition={
          active
            ? { duration: 0.9, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.3 }
        }
      />
    </motion.svg>
  );
}
