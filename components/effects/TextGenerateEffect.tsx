"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Aceternity UI-inspired Text Generate Effect adapted for light editorial mode.
 * Words transition smoothly from soft blur & fade to sharp warm ink.
 */
export function TextGenerateEffect({
  words,
  className,
  delay = 0.08,
}: {
  words: Array<{ text: string; serifItalic?: boolean; accent?: boolean }>;
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <h1 className={cn(className)}>
      {words.map((w, idx) => (
        <motion.span
          key={`${w.text}-${idx}`}
          initial={
            prefersReduced
              ? false
              : { opacity: 0, filter: "blur(8px)", y: 14 }
          }
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{
            duration: 0.56,
            delay: delay + idx * 0.075,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={cn(
            "inline-block mr-[0.22em]",
            w.serifItalic &&
              "font-serif italic font-normal text-[1.1em] tracking-normal",
            w.accent && "text-primary"
          )}
        >
          {w.text}
        </motion.span>
      ))}
    </h1>
  );
}
