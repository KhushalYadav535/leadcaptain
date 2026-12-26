"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ManifestoReveal } from "@/components/effects/ManifestoReveal";

export function LandingManifesto() {
  const plateRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: plateRef,
    offset: ["start end", "end start"],
  });
  const imgScale = useTransform(scrollYProgress, [0, 0.55], [1.1, 1.0]);
  const imgY = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="max-w-[980px]">
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            Why response speed matters
          </p>
          <ManifestoReveal
            tokens={[
              { text: "High-intent" },
              { text: "buyers" },
              { text: "rarely" },
              { text: "wait" },
              { text: "until" },
              { text: "Monday." },
              { text: "Every" },
              { text: "quiet" },
              { text: "form" },
              { text: "loses" },
              { text: "momentum" },
              { text: "in" },
              { text: "minutes.", italic: true, accent: true },
              { text: "Sentient" },
              { text: "turns" },
              { text: "every" },
              { text: "inquiry" },
              { text: "into" },
              { text: "a" },
              { text: "scored," },
              { text: "assigned," },
              { text: "active" },
              { text: "conversation." },
            ]}
          />
        </div>

        {/* Full-bleed filmic scroll-scale architectural plate */}
        <figure
          ref={plateRef}
          className="mt-16 overflow-hidden rounded-[12px] border border-border bg-surface-tint"
        >
          <div className="aspect-[16/9] w-full overflow-hidden">
            <motion.img
              style={{ scale: imgScale, y: imgY }}
              src="/images/living-studio.jpg"
              alt="Minimalist sunlit living room in Bengaluru with oatmeal linen sofa, solid teak table, and deep teal ceramic vessel"
              className="h-full w-full object-cover will-change-transform"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            <span>Demo vertical · Residential interiors (₹2L – ₹8L ticket)</span>
            <span>Bengaluru · Mumbai · Pune · Hyderabad · Delhi NCR · Chennai</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
