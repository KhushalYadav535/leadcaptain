"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface WordToken {
  text: string;
  accent?: boolean;
  italic?: boolean;
}

/**
 * Basement Studio / Awwwards-style scrubbed typography manifesto.
 * Words progressively ignite from muted warm sand to crisp espresso
 * (and vivid orange Instrument Serif accents) as the user scrolls.
 */
export function ManifestoReveal({
  tokens,
  className,
}: {
  tokens: WordToken[];
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      el.querySelectorAll<HTMLElement>("[data-word]").forEach((w) => {
        w.style.opacity = "1";
        w.style.transform = "translateY(0)";
      });
      return;
    }

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll<HTMLElement>("[data-word]");
      gsap.fromTo(
        words,
        { opacity: 0.16, y: 8 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={cn("select-none", className)}>
      <p className="font-display text-[clamp(1.9rem,4.4vw,3.9rem)] font-bold leading-[1.12] tracking-[-0.03em] text-ink">
        {tokens.map((tok, i) => (
          <span
            key={i}
            data-word
            className={cn(
              "inline-block mr-[0.26em] transition-colors will-change-transform",
              tok.italic && "font-serif italic font-normal text-[1.14em] tracking-normal",
              tok.accent && "text-primary"
            )}
          >
            {tok.text}
          </span>
        ))}
      </p>
    </div>
  );
}
