"use client";

import { useEffect, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useDemoStore } from "@/lib/store";
import { ChartCard } from "@/components/molecules/ChartCard";
import { TOKENS } from "@/lib/tokens";
import { LEAD_SOURCES } from "@/lib/types";

export function SourceChart() {
  const leads = useDemoStore((s) => s.leads);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const data = LEAD_SOURCES.map((src, idx) => ({
    name: src,
    value: leads.filter((l) => l.source === src).length,
    color: TOKENS.chartPalette[idx % TOKENS.chartPalette.length],
  })).filter((d) => d.value > 0);

  return (
    <ChartCard
      title="Leads by Source"
      subtitle="Channel attribution across inbound & paid"
    >
      <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
        <div className="h-[210px] w-full">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={56}
                  outerRadius={86}
                  paddingAngle={3}
                  stroke={TOKENS.color.surface}
                  strokeWidth={2}
                >
                  {data.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: TOKENS.color.surface,
                    border: `1px solid ${TOKENS.color.borderStrong}`,
                    borderRadius: 12,
                    fontSize: 12,
                    color: TOKENS.color.ink,
                    boxShadow: TOKENS.shadow.warmMd,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full rounded-full bg-surface-tint/60 animate-pulse" />
          )}
        </div>

        <ul className="space-y-2.5">
          {data.map((d) => {
            const pct = leads.length
              ? Math.round((d.value / leads.length) * 100)
              : 0;
            return (
              <li
                key={d.name}
                className="flex items-center justify-between text-xs"
              >
                <span className="flex items-center gap-2 text-ink-soft font-medium">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: d.color }}
                  />
                  {d.name}
                </span>
                <span className="font-display font-bold tabular text-ink">
                  {d.value}{" "}
                  <span className="font-sans font-normal text-muted">
                    ({pct}%)
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </ChartCard>
  );
}
