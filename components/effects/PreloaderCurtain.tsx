"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SESSION_FLAG = "sd-growth-intro-seen-v1";

/**
 * Fast, once-per-session editorial opening curtain (0.95s) inspired by
 * Awwwards SOTD sites. Never blocks returning navigation or reduced-motion users.
 */
export function PreloaderCurtain() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    try {
      if (window.sessionStorage.getItem(SESSION_FLAG) === "1") return;
      window.sessionStorage.setItem(SESSION_FLAG, "1");
    } catch {
      return;
    }

    setShow(true);
    let raf = 0;
    const start = performance.now();
    const duration = 760;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 2.6);
      setProgress(Math.round(eased * 100));
      if (p < 1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setShow(false), 180);
      }
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="sd-preloader"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-ink px-6 py-8 text-canvas sm:px-12 sm:py-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-peach/75">
            <span>Sentient Digital</span>
            <span>Growth &amp; Revenue Suite</span>
          </div>

          <div className="flex flex-col items-center justify-center text-center">
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-extrabold tracking-[-0.04em] sm:text-6xl"
            >
              Every lead{" "}
              <span className="font-serif italic font-normal text-primary text-[1.12em]">
                answered.
              </span>
            </motion.span>
          </div>

          <div className="space-y-3">
            <div className="flex items-end justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-canvas/60">
                Initializing 3D studio
              </span>
              <span className="font-serif italic text-5xl leading-none text-amber tabular sm:text-6xl">
                {String(progress).padStart(2, "0")}
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-canvas/15">
              <div
                className="h-full bg-accent-gradient transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
