"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Aceternity Spotlight beam adapted cleanly for warm light cream backgrounds.
 */
export function AmbientSpotlight({ className }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReduced ? false : { opacity: 0.3, scale: 0.96 }}
      animate={
        prefersReduced
          ? { opacity: 0.45 }
          : { opacity: [0.35, 0.55, 0.35], scale: [0.96, 1.04, 0.96] }
      }
      transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      className={cn(
        "pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[720px] rounded-full bg-gradient-to-br from-primary/20 via-amber/12 to-transparent blur-[90px]",
        className
      )}
    />
  );
}
