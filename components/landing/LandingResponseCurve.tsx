"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TOKENS } from "@/lib/tokens";
import { cn } from "@/lib/utils";

const POINTS = [
  { label: "16s", index: 100, note: "Sentient auto-reply window. Buyer still has your tab open and replies immediately.", status: "Peak intent", tone: "teal" as const },
  { label: "1m", index: 86, note: "Still warm — instant advisor alert keeps the conversation alive.", status: "Very high", tone: "teal" as const },
  { label: "5m", index: 61, note: "Window narrows fast. Nearly 40% of momentum has already started cooling.", status: "Dropping", tone: "orange" as const },
  { label: "30m", index: 34, note: "High-intent shoppers are actively comparing quotes from 2–3 competitors.", status: "At risk", tone: "orange" as const },
  { label: "2h", index: 19, note: "Delayed manual callback feels cold; answer rates plunge steeply.", status: "Cold drift", tone: "danger" as const },
  { label: "24h", index: 9, note: "Spreadsheet download next morning — most serious buyers have moved on.", status: "Lost window", tone: "danger" as const },
];

/**
 * Interactive Speed-to-Lead Decay Graph.
 * Visitors click any timestamp along the decay curve to snap the live marker
 * and see why replying in 16 seconds transforms qualification rates.
 */
export function LandingResponseCurve() {
  const [mounted, setMounted] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const current = POINTS[selectedIdx];

  return (
    <section className="border-t border-border bg-canvas py-24 sm:py-32">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left story + interactive timestamp switcher */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Response decay curve
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[38px]">
              Intent evaporates faster than teams think.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Click any reply delay below to inspect the relative likelihood of
              qualifying a high-intent buyer.
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {POINTS.map((p, idx) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={cn(
                    "rounded-[7px] border px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer",
                    idx === selectedIdx
                      ? p.tone === "teal"
                        ? "border-teal bg-teal text-white"
                        : p.tone === "danger"
                        ? "border-danger bg-danger text-white"
                        : "border-primary bg-primary text-white"
                      : "border-border-strong bg-surface text-ink-soft hover:border-ink/40"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-[12px] border border-border-strong bg-surface p-5 shadow-[var(--shadow-warm-sm)]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono uppercase tracking-[0.14em] text-muted">
                  Reply after {current.label}
                </span>
                <span
                  className={cn(
                    "rounded-[5px] px-2 py-0.5 font-semibold text-[11px]",
                    current.tone === "teal" && "bg-teal-soft text-teal",
                    current.tone === "orange" && "bg-surface-tint text-primary-deep",
                    current.tone === "danger" && "bg-danger-soft text-danger"
                  )}
                >
                  {current.status}
                </span>
              </div>
              <p className="mt-3 font-display text-4xl font-bold tabular tracking-[-0.03em] text-ink">
                {current.index}
                <span className="ml-1 text-base font-normal text-muted">
                  / 100 intent index
                </span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                {current.note}
              </p>
            </div>
          </div>

          {/* Right interactive decay curve */}
          <div className="rounded-[14px] border border-border-strong/80 bg-surface p-6 shadow-[var(--shadow-warm-md)] lg:col-span-7">
            <div className="mb-4 flex items-center justify-between text-xs">
              <span className="font-semibold text-ink">
                Relative qualification likelihood vs reply time
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-teal">
                Illustrative curve
              </span>
            </div>

            <div className="h-[310px] w-full">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={POINTS}>
                    <defs>
                      <linearGradient id="decayGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={TOKENS.color.primary} stopOpacity={0.28} />
                        <stop offset="95%" stopColor={TOKENS.color.primary} stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke={TOKENS.color.border}
                    />
                    <XAxis
                      dataKey="label"
                      tick={{ fill: TOKENS.color.inkSoft, fontSize: 12 }}
                      axisLine={{ stroke: TOKENS.color.borderStrong }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 105]}
                      tick={{ fill: TOKENS.color.muted, fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      width={36}
                    />
                    <Tooltip
                      formatter={(val) => [`${val} / 100`, "Intent Index"]}
                      contentStyle={{
                        backgroundColor: TOKENS.color.surface,
                        border: `1px solid ${TOKENS.color.borderStrong}`,
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="index"
                      stroke={TOKENS.color.primary}
                      strokeWidth={2.5}
                      fill="url(#decayGrad)"
                    />
                    <ReferenceLine
                      x={current.label}
                      stroke={TOKENS.color.ink}
                      strokeDasharray="4 4"
                    />
                    <ReferenceDot
                      x={current.label}
                      y={current.index}
                      r={7}
                      fill={
                        current.tone === "teal"
                          ? TOKENS.color.teal
                          : current.tone === "danger"
                          ? TOKENS.color.danger
                          : TOKENS.color.primary
                      }
                      stroke={TOKENS.color.surface}
                      strokeWidth={2.5}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full rounded-lg bg-surface-tint animate-pulse" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
