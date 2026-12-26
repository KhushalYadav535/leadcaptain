"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { TransitionCurtain } from "./TransitionCurtain";
import { ToastContainer } from "@/components/molecules/Toast";
import { CommandPalette } from "@/components/organisms/CommandPalette";
import { useDemoStore } from "@/lib/store";

export function AppProviders({ children }: { children: ReactNode }) {
  const setHasHydrated = useDemoStore((s) => s.setHasHydrated);

  useEffect(() => {
    setHasHydrated(true);
  }, [setHasHydrated]);

  return (
    <MotionConfig reducedMotion="user">
      <TransitionCurtain>{children}</TransitionCurtain>
      <CommandPalette />
      <ToastContainer />
    </MotionConfig>
  );
}
