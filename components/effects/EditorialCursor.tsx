"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Subtle Awwwards-style trailing editorial cursor (desktop fine-pointer only).
 * Automatically expands into a warm pill with a micro-label over elements
 * carrying `data-cursor="LABEL"` (e.g. EXPLORE, OPEN, VIEW).
 */
export function EditorialCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 26, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 26, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorHost) {
        setLabel(cursorHost.getAttribute("data-cursor"));
        setHovering(true);
        return;
      }
      const interactive = target?.closest("a, button, [role='button'], select");
      setLabel(null);
      setHovering(Boolean(interactive));
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden lg:block">
      {/* Crisp damped outer ring / morphing label pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          width: label ? 82 : hovering ? 46 : 28,
          height: label ? 32 : hovering ? 46 : 28,
          scale: pressed ? 0.88 : 1,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className={`fixed -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border backdrop-blur-xs ${
          label
            ? "border-primary/40 bg-ink text-canvas shadow-[var(--shadow-warm-lg)]"
            : hovering
            ? "border-primary/60 bg-primary/10"
            : "border-ink/25 bg-surface/15"
        }`}
      >
        {label && (
          <span className="font-mono text-[9px] font-bold tracking-[0.16em] uppercase">
            {label}
          </span>
        )}
      </motion.div>

      {/* Razor-sharp inner espresso dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{ opacity: visible && !label ? 1 : 0, scale: pressed ? 1.4 : 1 }}
        transition={{ duration: 0.12 }}
        className="fixed h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
      />
    </div>
  );
}
