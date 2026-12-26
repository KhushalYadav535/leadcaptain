"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroScene3D = dynamic(
  () => import("./HeroScene3D").then((m) => m.HeroScene3D),
  { ssr: false }
);

/**
 * Calm gallery-framed 3D architectural sculpture container.
 * No bouncy chips, no dashed rotating rings — pure studio lighting & silence.
 */
export function HeroSceneWrapper() {
  const [mount3D, setMount3D] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;
    const id = window.setTimeout(() => setMount3D(true), 120);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] border border-border bg-surface-tint">
      {mount3D ? (
        <HeroScene3D />
      ) : (
        <img
          src="/images/materials-flatlay.jpg"
          alt="Warm architectural material palette: oak, travertine, terracotta, and teal glaze"
          className="h-full w-full object-cover"
        />
      )}
      <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        <span>Object 01 · Scoring Core</span>
        <span>Interactive · WebGL</span>
      </div>
    </div>
  );
}
