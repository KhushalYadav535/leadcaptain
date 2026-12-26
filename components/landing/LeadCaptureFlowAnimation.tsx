"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCheck,
  Globe,
  IndianRupee,
  Megaphone,
  MessageCircle,
  Play,
  Search,
  UserCheck,
} from "lucide-react";
import { TOKENS } from "@/lib/tokens";
import { cn } from "@/lib/utils";

const SOURCES = [
  { id: "web", label: "Website Form", meta: "120ms", icon: Globe, y: 78 },
  { id: "meta", label: "Meta Lead Ads", meta: "180ms", icon: Megaphone, y: 162 },
  { id: "google", label: "Google Search", meta: "150ms", icon: Search, y: 246 },
  { id: "wa", label: "WhatsApp Click", meta: "90ms", icon: MessageCircle, y: 330 },
] as const;

const OUTPUTS = [
  { id: "rep", label: "Advisor Assigned", meta: "Priya / Arjun", icon: UserCheck, y: 108, tone: "orange" as const },
  { id: "reply", label: "WhatsApp Reply", meta: "16s delivered", icon: CheckCheck, y: 204, tone: "teal" as const },
  { id: "deal", label: "Pipeline Synced", meta: "₹ Live INR", icon: IndianRupee, y: 300, tone: "ink" as const },
] as const;

const SAMPLE_FEED = [
  { name: "Ananya Rao", src: "meta", score: 94, band: "Hot", city: "Bengaluru" },
  { name: "Vikramaditya S.", src: "google", score: 91, band: "Hot", city: "Mumbai" },
  { name: "Neha Deshmukh", src: "wa", score: 82, band: "Hot", city: "Pune" },
  { name: "Pooja Joshi", src: "web", score: 64, band: "Warm", city: "Pune" },
] as const;

/**
 * Stripe / Attio / n8n-style Animated Beam Lead Capture Flow.
 * Replaces the abstract 3D torus knot with a crystal-clear, alive routing graph
 * showing inbound leads streaming along curved SVG arrows into the AI Scoring Core
 * and fanning out to advisor assignment, WhatsApp delivery, and pipeline revenue.
 */
export function LeadCaptureFlowAnimation() {
  const [activeFeedIdx, setActiveFeedIdx] = useState(0);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [processedCount, setProcessedCount] = useState(343);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveFeedIdx((i) => (i + 1) % SAMPLE_FEED.length);
      setProcessedCount((c) => c + 1);
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  const current = SAMPLE_FEED[activeFeedIdx];

  const triggerBurst = () => {
    setActiveFeedIdx((i) => (i + 1) % SAMPLE_FEED.length);
    setProcessedCount((c) => c + 1);
    setBurstKey((k) => k + 1);
  };

  const isSourceActive = (id: string) =>
    hoveredNode ? hoveredNode === id : current.src === id;

  const isOutputActive = (id: string) =>
    hoveredNode ? hoveredNode === id : true;

  // Center coordinates in 680 x 408 SVG viewBox
  const leftEndX = 186;
  const centerLeftX = 278;
  const centerRightX = 402;
  const rightStartX = 494;
  const centerY = 204;

  return (
    <div className="overflow-hidden rounded-[14px] border border-border-strong/80 bg-surface shadow-[var(--shadow-warm-md)]">
      {/* Top chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-elevated px-4 py-2.5 text-[11px]">
        <div className="flex items-center gap-2 font-mono text-muted">
          <span className="h-2 w-2 rounded-full bg-teal animate-pulse" />
          <span className="uppercase tracking-[0.14em] text-ink font-medium">
            Live Lead Routing Graph
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10.5px] text-muted">
          <span className="tabular">
            Routed today: <strong className="text-ink">{processedCount}</strong>
          </span>
          <button
            type="button"
            onClick={triggerBurst}
            className="inline-flex items-center gap-1 rounded-[5px] border border-border-strong bg-surface px-2 py-0.5 text-ink hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            <Play className="h-2.5 w-2.5 fill-current" />
            Fire lead
          </button>
        </div>
      </div>

      {/* Interactive SVG + HTML Flow Stage */}
      <div className="relative bg-warm-dots bg-canvas/70 px-3 py-4 sm:px-5 sm:py-5 overflow-x-auto">
        <div className="relative mx-auto min-w-[580px] max-w-[680px] h-[360px] sm:h-[408px]">
          {/* Curved SVG arrows + animated traveling packets */}
          <svg
            viewBox="0 0 680 408"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <marker
                id="arrow-orange"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={TOKENS.color.primary} />
              </marker>
              <marker
                id="arrow-teal"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={TOKENS.color.teal} />
              </marker>
              <marker
                id="arrow-ink"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={TOKENS.color.ink} />
              </marker>
            </defs>

            {/* Left sources -> Center AI Core */}
            {SOURCES.map((src, i) => {
              const d = `M ${leftEndX} ${src.y} C ${leftEndX + 46} ${src.y}, ${centerLeftX - 46} ${centerY}, ${centerLeftX} ${centerY}`;
              const active = isSourceActive(src.id);
              return (
                <g key={src.id}>
                  <path
                    d={d}
                    stroke={active ? TOKENS.color.primary : TOKENS.color.borderStrong}
                    strokeWidth={active ? 2 : 1.25}
                    strokeDasharray={active ? "none" : "4 4"}
                    markerEnd={active ? "url(#arrow-orange)" : undefined}
                    className="transition-all duration-300"
                    opacity={active ? 0.9 : 0.6}
                  />
                  {/* Continuous flowing data packet */}
                  <circle
                    key={`${src.id}-${burstKey}`}
                    r={active ? 4.5 : 2.8}
                    fill={TOKENS.color.primary}
                    opacity={active ? 1 : 0.45}
                  >
                    <animateMotion
                      dur={active ? "1.6s" : `${2.8 + i * 0.4}s`}
                      repeatCount="indefinite"
                      path={d}
                    />
                  </circle>
                </g>
              );
            })}

            {/* Center AI Core -> Right outputs */}
            {OUTPUTS.map((out, i) => {
              const d = `M ${centerRightX} ${centerY} C ${centerRightX + 46} ${centerY}, ${rightStartX - 46} ${out.y}, ${rightStartX} ${out.y}`;
              const active = isOutputActive(out.id);
              const color =
                out.tone === "teal"
                  ? TOKENS.color.teal
                  : out.tone === "orange"
                  ? TOKENS.color.primary
                  : TOKENS.color.ink;
              const marker =
                out.tone === "teal"
                  ? "url(#arrow-teal)"
                  : out.tone === "orange"
                  ? "url(#arrow-orange)"
                  : "url(#arrow-ink)";
              return (
                <g key={out.id}>
                  <path
                    d={d}
                    stroke={color}
                    strokeWidth={active ? 2 : 1.25}
                    markerEnd={marker}
                    opacity={active ? 0.85 : 0.25}
                    className="transition-all duration-300"
                  />
                  <circle
                    key={`${out.id}-${burstKey}`}
                    r={active ? 4 : 2.5}
                    fill={color}
                    opacity={active ? 1 : 0.2}
                  >
                    <animateMotion
                      dur={`${1.5 + i * 0.25}s`}
                      begin={`${0.25 + i * 0.2}s`}
                      repeatCount="indefinite"
                      path={d}
                    />
                  </circle>
                </g>
              );
            })}
          </svg>

          {/* Left source nodes */}
          {SOURCES.map((src) => {
            const Icon = src.icon;
            const active = isSourceActive(src.id);
            return (
              <button
                key={src.id}
                type="button"
                onMouseEnter={() => setHoveredNode(src.id)}
                onMouseLeave={() => setHoveredNode(null)}
                style={{ top: `${(src.y / 408) * 100}%` }}
                className={cn(
                  "absolute left-0 -translate-y-1/2 flex w-[27%] items-center gap-2.5 rounded-[9px] border bg-surface px-3 py-2.5 text-left transition-all cursor-pointer",
                  active
                    ? "border-primary shadow-[var(--shadow-warm-md)] scale-[1.02]"
                    : "border-border hover:border-border-strong"
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px]",
                    active
                      ? "bg-primary text-white"
                      : "bg-surface-tint text-ink-soft"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11.5px] font-semibold text-ink leading-tight">
                    {src.label}
                  </p>
                  <p className="font-mono text-[9.5px] text-muted">{src.meta}</p>
                </div>
              </button>
            );
          })}

          {/* Center hub: Sentient AI Core */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[124px]">
            <div className="relative rounded-[14px] border border-ink bg-ink p-3.5 text-center text-canvas shadow-[var(--shadow-warm-lg)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 rounded-[18px] border border-primary/40 animate-pulse"
              />
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-peach/80">
                AI Core
              </p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.name}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="mt-1.5"
                >
                  <p className="font-display text-2xl font-bold tabular text-amber leading-none">
                    {current.score}
                  </p>
                  <p className="mt-1 truncate text-[10.5px] font-medium text-canvas">
                    {current.name.split(" ")[0]}
                  </p>
                  <p className="text-[9.5px] text-canvas/65">{current.band} · {current.city}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right output nodes */}
          {OUTPUTS.map((out) => {
            const Icon = out.icon;
            const active = isOutputActive(out.id);
            return (
              <button
                key={out.id}
                type="button"
                onMouseEnter={() => setHoveredNode(out.id)}
                onMouseLeave={() => setHoveredNode(null)}
                style={{ top: `${(out.y / 408) * 100}%` }}
                className={cn(
                  "absolute right-0 -translate-y-1/2 flex w-[27%] items-center gap-2.5 rounded-[9px] border bg-surface px-3 py-2.5 text-left transition-all cursor-pointer",
                  active && out.tone === "teal"
                    ? "border-teal/50 bg-whatsapp/60 shadow-[var(--shadow-warm-md)]"
                    : active && out.tone === "orange"
                    ? "border-primary/50 shadow-[var(--shadow-warm-md)]"
                    : active
                    ? "border-ink/40 shadow-[var(--shadow-warm-md)]"
                    : "border-border opacity-50"
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px]",
                    out.tone === "teal"
                      ? "bg-teal text-white"
                      : out.tone === "orange"
                      ? "bg-primary text-white"
                      : "bg-ink text-canvas"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11.5px] font-semibold text-ink leading-tight">
                    {out.label}
                  </p>
                  <p className="font-mono text-[9.5px] text-muted">{out.meta}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Caption strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface-elevated px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
        <span>Hover any node to trace path</span>
        <span>Current lead: {current.name} ({current.band})</span>
      </div>
    </div>
  );
}
