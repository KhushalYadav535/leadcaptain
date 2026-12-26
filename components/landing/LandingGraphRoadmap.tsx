"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TOKENS } from "@/lib/tokens";
import { cn } from "@/lib/utils";

type Branch = "all" | "hot" | "warm" | "cold";

const BRANCH_BUTTONS: Array<{ id: Branch; label: string }> = [
  { id: "all", label: "All paths" },
  { id: "hot", label: "Hot (76–100)" },
  { id: "warm", label: "Warm (48–75)" },
  { id: "cold", label: "Cold (<48)" },
];

/**
 * Full-width interconnected Lead-to-Revenue Roadmap Graph.
 * Built in today's n8n / Clay / Attio / Linear architectural diagram style:
 * curved SVG arrows, animated traveling signal dots, mini conversion bars,
 * and interactive branch path highlighting (Hot / Warm / Cold).
 */
export function LandingGraphRoadmap() {
  const [branch, setBranch] = useState<Branch>("all");

  const hotOn = branch === "all" || branch === "hot";
  const warmOn = branch === "all" || branch === "warm";
  const coldOn = branch === "all" || branch === "cold";

  return (
    <section
      id="roadmap"
      className="border-t border-border bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Architecture roadmap
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[38px]">
              How every lead branches to revenue.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
              Filter a priority band to trace its exact automated route from
              inbound capture to closed-won INR revenue.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-[8px] border border-border-strong bg-surface p-1">
            {BRANCH_BUTTONS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBranch(b.id)}
                className={cn(
                  "rounded-[6px] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  branch === b.id
                    ? b.id === "hot"
                      ? "bg-danger text-white"
                      : b.id === "warm"
                      ? "bg-primary text-white"
                      : b.id === "cold"
                      ? "bg-ink text-canvas"
                      : "bg-ink text-canvas"
                    : "text-ink-soft hover:bg-surface-tint"
                )}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interconnected Roadmap Graph Canvas */}
        <div className="overflow-x-auto rounded-[14px] border border-border-strong/80 bg-surface-elevated bg-warm-dots p-5 shadow-[var(--shadow-warm-md)] sm:p-8">
          <div className="relative mx-auto min-w-[980px] max-w-[1200px] h-[390px]">
            {/* Connected curved SVG arrows with arrowheads & traveling dots */}
            <svg
              viewBox="0 0 1200 390"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <marker id="rm-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={TOKENS.color.ink} />
                </marker>
                <marker id="rm-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={TOKENS.color.danger} />
                </marker>
                <marker id="rm-primary" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={TOKENS.color.primary} />
                </marker>
                <marker id="rm-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={TOKENS.color.cold} />
                </marker>
                <marker id="rm-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={TOKENS.color.teal} />
                </marker>
              </defs>

              {/* Stage 1 -> Stage 2 */}
              <path
                d="M 218 195 L 292 195"
                stroke={TOKENS.color.ink}
                strokeWidth="2"
                markerEnd="url(#rm-ink)"
              />
              <circle r="4" fill={TOKENS.color.ink}>
                <animateMotion dur="1.4s" repeatCount="indefinite" path="M 218 195 L 292 195" />
              </circle>

              {/* Stage 2 -> Hot Branch */}
              <path
                d="M 510 195 C 555 195, 555 68, 608 68"
                stroke={TOKENS.color.danger}
                strokeWidth={hotOn ? 2.2 : 1.2}
                opacity={hotOn ? 1 : 0.2}
                markerEnd="url(#rm-danger)"
                className="transition-opacity duration-300"
              />
              {hotOn && (
                <circle r="4.2" fill={TOKENS.color.danger}>
                  <animateMotion dur="1.8s" repeatCount="indefinite" path="M 510 195 C 555 195, 555 68, 608 68" />
                </circle>
              )}

              {/* Stage 2 -> Warm Branch */}
              <path
                d="M 510 195 L 608 195"
                stroke={TOKENS.color.primary}
                strokeWidth={warmOn ? 2.2 : 1.2}
                opacity={warmOn ? 1 : 0.2}
                markerEnd="url(#rm-primary)"
                className="transition-opacity duration-300"
              />
              {warmOn && (
                <circle r="4.2" fill={TOKENS.color.primary}>
                  <animateMotion dur="2.1s" repeatCount="indefinite" path="M 510 195 L 608 195" />
                </circle>
              )}

              {/* Stage 2 -> Cold Branch */}
              <path
                d="M 510 195 C 555 195, 555 322, 608 322"
                stroke={TOKENS.color.cold}
                strokeWidth={coldOn ? 2 : 1.2}
                strokeDasharray="5 4"
                opacity={coldOn ? 0.9 : 0.2}
                markerEnd="url(#rm-muted)"
                className="transition-opacity duration-300"
              />
              {coldOn && (
                <circle r="3.6" fill={TOKENS.color.cold}>
                  <animateMotion dur="2.6s" repeatCount="indefinite" path="M 510 195 C 555 195, 555 322, 608 322" />
                </circle>
              )}

              {/* Hot -> Won */}
              <path
                d="M 874 68 C 920 68, 920 170, 968 170"
                stroke={TOKENS.color.teal}
                strokeWidth={hotOn ? 2.2 : 1.2}
                opacity={hotOn ? 1 : 0.2}
                markerEnd="url(#rm-teal)"
                className="transition-opacity duration-300"
              />
              {hotOn && (
                <circle r="4" fill={TOKENS.color.teal}>
                  <animateMotion dur="1.7s" repeatCount="indefinite" path="M 874 68 C 920 68, 920 170, 968 170" />
                </circle>
              )}

              {/* Warm -> Won */}
              <path
                d="M 874 195 L 968 195"
                stroke={TOKENS.color.teal}
                strokeWidth={warmOn ? 2.2 : 1.2}
                opacity={warmOn ? 0.9 : 0.2}
                markerEnd="url(#rm-teal)"
                className="transition-opacity duration-300"
              />
              {warmOn && (
                <circle r="4" fill={TOKENS.color.teal}>
                  <animateMotion dur="2.2s" repeatCount="indefinite" path="M 874 195 L 968 195" />
                </circle>
              )}

              {/* Cold -> Won */}
              <path
                d="M 874 322 C 920 322, 920 220, 968 220"
                stroke={TOKENS.color.cold}
                strokeWidth={coldOn ? 1.8 : 1}
                strokeDasharray="4 4"
                opacity={coldOn ? 0.85 : 0.2}
                markerEnd="url(#rm-teal)"
                className="transition-opacity duration-300"
              />
            </svg>

            {/* Node 1: Capture */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[218px] rounded-[12px] border border-border-strong bg-surface p-4 shadow-[var(--shadow-warm-sm)]">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                01 · Capture
              </p>
              <h3 className="mt-1 font-display text-[15px] font-semibold text-ink">
                All Channels In
              </h3>
              <p className="mt-1 text-xs text-ink-soft">
                Web · Meta · Google · WhatsApp
              </p>
              <div className="mt-3 flex items-end gap-1 h-7">
                {[38, 62, 48, 84, 70, 96].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-[2px] bg-ink/80"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <p className="mt-2 font-mono text-[10px] tabular text-muted">
                343 leads / month
              </p>
            </div>

            {/* Node 2: AI Router */}
            <div className="absolute left-[292px] top-1/2 -translate-y-1/2 w-[218px] rounded-[12px] border border-ink bg-ink p-4 text-canvas shadow-[var(--shadow-warm-md)]">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-peach/80">
                02 · Decision Router
              </p>
              <h3 className="mt-1 font-display text-[15px] font-semibold">
                AI Score &amp; Split
              </h3>
              <p className="mt-1 text-xs text-canvas/75">
                Budget + City + Intent + Source
              </p>
              <div className="mt-3 space-y-1.5 font-mono text-[10px]">
                <div className="flex justify-between">
                  <span className="text-canvas/70">Latency</span>
                  <span className="text-amber">0.18s</span>
                </div>
                <div className="h-1.5 rounded-full bg-canvas/20 overflow-hidden">
                  <div className="h-full w-11/12 rounded-full bg-primary" />
                </div>
              </div>
            </div>

            {/* Branch A: Hot */}
            <div
              className={cn(
                "absolute left-[608px] top-[16px] w-[266px] rounded-[12px] border p-4 transition-all duration-300",
                hotOn
                  ? "border-danger/45 bg-surface shadow-[var(--shadow-warm-md)]"
                  : "border-border bg-surface/50 opacity-35"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-danger font-semibold">
                  Hot ≥ 76
                </span>
                <span className="font-mono text-[10px] font-semibold tabular text-danger">
                  44% win
                </span>
              </div>
              <h3 className="mt-1 font-display text-[14.5px] font-semibold text-ink">
                Instant Advisor Alert + WhatsApp
              </h3>
              <p className="mt-1 text-[11.5px] text-ink-soft">
                Assigned to top studio rep · 16s reply SLA
              </p>
            </div>

            {/* Branch B: Warm */}
            <div
              className={cn(
                "absolute left-[608px] top-[143px] w-[266px] rounded-[12px] border p-4 transition-all duration-300",
                warmOn
                  ? "border-primary/45 bg-surface shadow-[var(--shadow-warm-md)]"
                  : "border-border bg-surface/50 opacity-35"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-primary font-semibold">
                  Warm 48–75
                </span>
                <span className="font-mono text-[10px] font-semibold tabular text-primary">
                  28% win
                </span>
              </div>
              <h3 className="mt-1 font-display text-[14.5px] font-semibold text-ink">
                Day 1 / 3 / 7 Follow-up Cadence
              </h3>
              <p className="mt-1 text-[11.5px] text-ink-soft">
                Sends finish palettes &amp; showroom slots
              </p>
            </div>

            {/* Branch C: Cold */}
            <div
              className={cn(
                "absolute left-[608px] top-[270px] w-[266px] rounded-[12px] border p-4 transition-all duration-300",
                coldOn
                  ? "border-border-strong bg-surface shadow-[var(--shadow-warm-sm)]"
                  : "border-border bg-surface/50 opacity-35"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted font-semibold">
                  Cold &lt; 48
                </span>
                <span className="font-mono text-[10px] font-semibold tabular text-muted">
                  9% nurture
                </span>
              </div>
              <h3 className="mt-1 font-display text-[14.5px] font-semibold text-ink">
                Automated Nurture Drip
              </h3>
              <p className="mt-1 text-[11.5px] text-ink-soft">
                Zero rep bandwidth · bi-weekly cost guide
              </p>
            </div>

            {/* Node 4: Closed Won */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[232px] rounded-[12px] border border-teal/40 bg-whatsapp p-4 shadow-[var(--shadow-warm-md)]">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal font-semibold">
                04 · Outcome
              </p>
              <h3 className="mt-1 font-display text-[15px] font-semibold text-ink">
                Closed Won &amp; Onboard
              </h3>
              <p className="mt-2 font-display text-2xl font-bold tabular text-teal leading-none">
                ₹20.1L+
              </p>
              <p className="mt-1 text-[11px] text-ink-soft">
                Auto-triggers site-measurement kit
              </p>
              <Link
                href="/pipeline"
                className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-semibold text-teal hover:underline"
              >
                Open Kanban
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
