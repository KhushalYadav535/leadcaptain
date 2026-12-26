"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STEPS = [
  {
    num: "01",
    title: "Capture from every channel",
    desc: "Website forms, Meta Lead Ads, Google Search, WhatsApp clicks, and showroom walk-ins flow into one ordered inbox with phone numbers masked by default.",
  },
  {
    num: "02",
    title: "Transparent AI qualification",
    desc: "Rule-based scoring weighs budget fit, studio city, intent keywords, and channel source. Every single point is visible and editable from Settings.",
  },
  {
    num: "03",
    title: "Instant WhatsApp response",
    desc: "Within sixty seconds, a personalized WhatsApp message fires with the assigned rep's context and Day 1, Day 3, and Day 7 follow-ups scheduled.",
  },
  {
    num: "04",
    title: "Close inside one pipeline",
    desc: "Drag opportunities through seven stages from New to Won with live INR column totals, rep leaderboards, and campaign ROI updating together.",
  },
];

export function LandingHowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      line.style.transform = "scaleY(1)";
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.45,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="workflow"
      ref={sectionRef}
      className="border-t border-border bg-surface-elevated py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12">
        {/* Sticky editorial material photograph */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Workflow
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[38px]">
              From first click to signed site visit.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Every step runs transparently in browser state so you can test real
              routing strategies, scoring weights, and message templates instantly.
            </p>

            <figure className="mt-8 overflow-hidden rounded-[12px] border border-border bg-surface">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/materials-flatlay.jpg"
                  alt="Curated interior material palette with fluted oak, travertine, burnt terracotta, teal glaze tile, and brushed brass"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                Material study · Oak, travertine, terracotta, teal
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Clean hairline numbered list with scroll-drawn accent thread */}
        <div className="relative pl-8 lg:col-span-7 lg:pl-12">
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-px bg-border-strong"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-[2px] -ml-[0.5px] origin-top bg-primary"
          />

          <div className="divide-y divide-border">
            {STEPS.map((step) => (
              <div key={step.num} className="py-8 first:pt-0 last:pb-0">
                <span className="font-mono text-[11px] font-medium text-primary">
                  {step.num}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-[1.68] text-ink-soft">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
