"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Barba.js-style cinematic view transition adapted cleanly for Next.js App Router.
 * Renders a razor-thin solar progress sweep + subtle cream architectural wipe
 * whenever navigating between major route segments, without breaking RSC hydration.
 */
export function TransitionCurtain({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const prevPath = useRef(pathname);
  const [wipeKey, setWipeKey] = useState(0);
  const [showWipe, setShowWipe] = useState(false);

  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      if (!prefersReduced) {
        setWipeKey((k) => k + 1);
        setShowWipe(true);
        const t = window.setTimeout(() => setShowWipe(false), 540);
        return () => window.clearTimeout(t);
      }
    }
  }, [pathname, prefersReduced]);

  return (
    <>
      <AnimatePresence>
        {showWipe && !prefersReduced && (
          <motion.div
            key={`bar-${wipeKey}`}
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: [1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 right-0 z-[90] h-[3px] origin-left bg-accent-gradient pointer-events-none"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showWipe && !prefersReduced && (
          <motion.div
            key={`curtain-${wipeKey}`}
            initial={{ scaleY: 0, originY: 1, opacity: 0.45 }}
            animate={{
              scaleY: [0, 0.14, 0],
              opacity: [0, 0.38, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-x-0 bottom-0 z-[80] h-screen bg-gradient-to-t from-surface-sand via-peach/60 to-transparent pointer-events-none"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <motion.div
        key={pathname}
        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
