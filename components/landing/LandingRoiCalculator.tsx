"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight } from "lucide-react";
import { TOKENS } from "@/lib/tokens";
import { Button } from "@/components/atoms/Button";
import { formatINRCompact } from "@/lib/utils";

/**
 * Interactive Ramp / HubSpot-style ROI & Revenue Recovery Calculator.
 * Updates a live Recharts comparison graph smoothly as visitors drag sliders
 * for their real monthly leads, deal value, and current reply delay.
 */
export function LandingRoiCalculator() {
  const [mounted, setMounted] = useState(false);
  const [leadsPerMonth, setLeadsPerMonth] = useState(350);
  const [avgTicket, setAvgTicket] = useState(450000);
  const [replyHours, setReplyHours] = useState(4);

  useEffect(() => {
    setMounted(true);
  }, []);

  const calc = useMemo(() => {
    // Realistic conservative conversion curve based on response speed
    const currentConv =
      replyHours <= 0.5 ? 0.065 : replyHours <= 2 ? 0.048 : replyHours <= 6 ? 0.036 : 0.025;
    const sentientConv = Math.min(0.092, Math.max(currentConv * 1.42, 0.068));

    const currentDeals = Math.round(leadsPerMonth * currentConv);
    const sentientDeals = Math.round(leadsPerMonth * sentientConv);
    const currentRev = currentDeals * avgTicket;
    const sentientRev = sentientDeals * avgTicket;
    const extraRev = Math.max(0, sentientRev - currentRev);

    return {
      currentDeals,
      sentientDeals,
      extraDeals: Math.max(0, sentientDeals - currentDeals),
      currentRev,
      sentientRev,
      extraRev,
      annualExtra: extraRev * 12,
      chart: [
        {
          label: "Current Pace",
          revenue: Number((currentRev / 100000).toFixed(1)),
          color: TOKENS.color.borderStrong,
        },
        {
          label: "With Sentient (<60s)",
          revenue: Number((sentientRev / 100000).toFixed(1)),
          color: TOKENS.color.teal,
        },
      ],
    };
  }, [leadsPerMonth, avgTicket, replyHours]);

  return (
    <section
      id="roi"
      className="border-t border-border bg-surface-elevated py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Revenue impact calculator
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[38px]">
              Estimate what slow replies cost you every month.
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Illustrative model · INR
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 rounded-[14px] border border-border-strong/80 bg-surface p-6 shadow-[var(--shadow-warm-md)] lg:grid-cols-12 lg:p-9">
          {/* Sliders */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="roi-leads" className="font-medium text-ink-soft">
                  Monthly incoming leads
                </label>
                <span className="font-display font-semibold tabular text-ink">
                  {leadsPerMonth}
                </span>
              </div>
              <input
                id="roi-leads"
                type="range"
                min={50}
                max={1500}
                step={25}
                value={leadsPerMonth}
                onChange={(e) => setLeadsPerMonth(Number(e.target.value))}
                className="mt-2.5 w-full accent-primary cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="roi-ticket" className="font-medium text-ink-soft">
                  Average deal value
                </label>
                <span className="font-display font-semibold tabular text-ink">
                  {formatINRCompact(avgTicket)}
                </span>
              </div>
              <input
                id="roi-ticket"
                type="range"
                min={100000}
                max={1500000}
                step={50000}
                value={avgTicket}
                onChange={(e) => setAvgTicket(Number(e.target.value))}
                className="mt-2.5 w-full accent-primary cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <label htmlFor="roi-delay" className="font-medium text-ink-soft">
                  Current avg first reply
                </label>
                <span className="font-display font-semibold tabular text-danger">
                  {replyHours < 1 ? "30 mins" : `${replyHours} hrs`}
                </span>
              </div>
              <input
                id="roi-delay"
                type="range"
                min={0.5}
                max={12}
                step={0.5}
                value={replyHours}
                onChange={(e) => setReplyHours(Number(e.target.value))}
                className="mt-2.5 w-full accent-primary cursor-pointer"
              />
            </div>

            {/* Extra revenue hero callout */}
            <div className="rounded-[10px] border border-teal/25 bg-whatsapp p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal font-semibold">
                Estimated extra revenue / month
              </p>
              <p className="mt-1.5 font-display text-3xl font-bold tracking-[-0.03em] tabular text-ink sm:text-[36px]">
                +{formatINRCompact(calc.extraRev)}
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                ~{calc.extraDeals} extra closed deals ·{" "}
                <strong className="text-teal tabular">
                  +{formatINRCompact(calc.annualExtra)}/yr
                </strong>
              </p>
            </div>

            <Link href="/dashboard" className="inline-block">
              <Button variant="dark" size="md">
                Explore live dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Live Comparison Chart */}
          <div className="flex flex-col justify-between rounded-[12px] border border-border bg-surface-elevated p-5 lg:col-span-7 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-ink">
                Monthly closed revenue comparison (₹ Lakh)
              </span>
              <span className="font-mono text-muted tabular">
                {calc.currentDeals} deals → {calc.sentientDeals} deals
              </span>
            </div>

            <div className="h-[280px] w-full">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={calc.chart} barSize={78}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke={TOKENS.color.border}
                    />
                    <XAxis
                      dataKey="label"
                      tick={{ fill: TOKENS.color.inkSoft, fontSize: 12, fontWeight: 500 }}
                      axisLine={{ stroke: TOKENS.color.borderStrong }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: TOKENS.color.muted, fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `₹${v}L`}
                      width={52}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(26, 23, 20, 0.03)" }}
                      formatter={(val) => [`₹${val}L / mo`, "Revenue"]}
                      contentStyle={{
                        backgroundColor: TOKENS.color.surface,
                        border: `1px solid ${TOKENS.color.borderStrong}`,
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                    />
                    <Bar dataKey="revenue" radius={[8, 8, 0, 0]}>
                      {calc.chart.map((entry) => (
                        <Cell key={entry.label} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full rounded-lg bg-surface-tint animate-pulse" />
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs">
              <div>
                <p className="text-muted">Current monthly pace</p>
                <p className="mt-0.5 font-display text-base font-semibold tabular text-ink">
                  {formatINRCompact(calc.currentRev)}
                </p>
              </div>
              <div>
                <p className="text-teal font-medium">With Sentient (&lt;60s)</p>
                <p className="mt-0.5 font-display text-base font-semibold tabular text-teal">
                  {formatINRCompact(calc.sentientRev)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
