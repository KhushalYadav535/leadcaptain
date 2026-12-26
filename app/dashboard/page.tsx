"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight, ArrowUpRight, Flame, Shuffle } from "lucide-react";
import { useDemoStore } from "@/lib/store";
import { generateRandomLeadDraft } from "@/lib/leads";
import { TOKENS } from "@/lib/tokens";
import { AppShell } from "@/components/templates/AppShell";
import { PageHeader } from "@/components/templates/PageHeader";
import { KpiRow } from "@/components/organisms/KpiRow";
import { FunnelChart } from "@/components/organisms/FunnelChart";
import { SourceChart } from "@/components/organisms/SourceChart";
import { LeadQuickDrawer } from "@/components/organisms/LeadQuickDrawer";
import { ChartCard } from "@/components/molecules/ChartCard";
import { ProgressBar } from "@/components/atoms/ProgressBar";
import { Avatar } from "@/components/atoms/Avatar";
import { Button } from "@/components/atoms/Button";
import { ScoreBadge } from "@/components/molecules/ScoreBadge";
import { Badge } from "@/components/atoms/Badge";
import { formatINR, formatINRCompact, formatRelativeTime } from "@/lib/utils";

export default function DashboardPage() {
  const router = useRouter();
  const leads = useDemoStore((s) => s.leads);
  const reps = useDemoStore((s) => s.reps);
  const automations = useDemoStore((s) => s.automations);
  const captureLead = useDemoStore((s) => s.captureLead);
  const pushToast = useDemoStore((s) => s.pushToast);

  const [mounted, setMounted] = useState(false);
  const [peekId, setPeekId] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const hotOpen = leads.filter(
    (l) => l.band === "Hot" && l.stage !== "Won" && l.stage !== "Lost"
  );
  const openPipeline = leads
    .filter((l) => l.stage !== "Won" && l.stage !== "Lost")
    .reduce((acc, l) => acc + l.dealValue, 0);
  const wonRevenue = leads
    .filter((l) => l.stage === "Won")
    .reduce((acc, l) => acc + l.dealValue, 0);
  const totalValue = Math.max(1, openPipeline + wonRevenue);
  const wonShare = Math.round((wonRevenue / totalValue) * 100);
  const activeAutomations = automations.filter((a) => a.enabled).length;

  // Dynamic 7-day revenue velocity series anchored to live store totals
  const velocityData = useMemo(() => {
    const base = Math.max(1200000, openPipeline * 0.62);
    const multipliers = [0.68, 0.74, 0.79, 0.85, 0.91, 0.96, 1.0];
    const labels = ["6d ago", "5d", "4d", "3d", "2d", "Yesterday", "Today"];
    return labels.map((day, idx) => ({
      day,
      pipeline: Math.round((base + (openPipeline - base) * multipliers[idx]) / 100000),
      won: Math.round((wonRevenue * (0.35 + idx * 0.108)) / 100000),
    }));
  }, [openPipeline, wonRevenue]);

  const handleInstantSimulate = () => {
    const res = captureLead(generateRandomLeadDraft());
    pushToast({
      title: `New lead: ${res.lead.name} (${res.lead.score})`,
      description: `${res.lead.city} · routed to ${res.rep.name}`,
      variant: "success",
      actionLabel: "Inspect",
      onAction: () => setPeekId(res.lead.id),
    });
  };

  const hotCount = leads.filter((l) => l.band === "Hot").length;
  const warmCount = leads.filter((l) => l.band === "Warm").length;
  const coldCount = leads.filter((l) => l.band === "Cold").length;
  const total = Math.max(1, leads.length);

  const repStats = reps
    .map((rep) => {
      const assigned = leads.filter((l) => l.assignedRepId === rep.id);
      const activeCount = assigned.filter(
        (l) => l.stage !== "Won" && l.stage !== "Lost"
      ).length;
      const won = assigned.filter((l) => l.stage === "Won");
      const wonValue = won.reduce((sum, l) => sum + l.dealValue, 0);
      return { rep, activeCount, wonCount: won.length, wonValue };
    })
    .sort((a, b) => b.wonValue - a.wonValue);

  const recentLeads = [...leads]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 7);

  return (
    <AppShell>
      <PageHeader
        eyebrow="Revenue Cockpit"
        title="Overview"
        description="Executive view across open pipeline, response speed, channel attribution, and active deals."
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={handleInstantSimulate}>
              <Shuffle className="h-3.5 w-3.5" />
              Simulate random lead
            </Button>
            <Link href="/capture">
              <Button variant="dark" size="sm">
                Open Capture Flow
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </>
        }
      />

      <div className="space-y-5">
        {/* Decision-centric exception strip (Ramp / Linear pattern) */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-border bg-surface px-4 py-3 text-[13px] shadow-[var(--shadow-warm-sm)]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-danger">
              <Flame className="h-3.5 w-3.5" />
              {hotOpen.length} hot deals active
            </span>
            <span className="text-border-strong">|</span>
            <span className="text-ink-soft">
              {activeAutomations} of {automations.length} automations live
            </span>
            <span className="hidden text-border-strong sm:inline">|</span>
            <span className="hidden text-muted sm:inline">
              Press <kbd className="rounded border border-border bg-surface-tint px-1.5 py-0.5 font-mono text-[10px] text-ink">⌘K</kbd> anywhere to jump
            </span>
          </div>
          {hotOpen[0] && (
            <button
              type="button"
              onClick={() => setPeekId(hotOpen[0].id)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-primary transition-colors cursor-pointer"
            >
              Inspect top hot lead ({hotOpen[0].name.split(" ")[0]})
              <ArrowRight className="h-3 w-3" />
            </button>
          )}
        </div>

        {/* Mercury-style Single-Anchor Revenue Card + Velocity Spark Area */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-[12px] border border-border bg-surface p-6 shadow-[var(--shadow-warm-sm)] lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Total Active Pipeline
              </p>
              <p className="mt-2 font-display text-4xl font-semibold tracking-[-0.04em] tabular text-ink sm:text-[42px]">
                {formatINR(openPipeline)}
              </p>
              <div className="mt-3 flex items-center gap-3 text-xs">
                <span className="rounded-[5px] bg-teal-soft px-2 py-0.5 font-medium text-teal tabular">
                  Won {formatINRCompact(wonRevenue)}
                </span>
                <span className="text-muted">
                  {wonShare}% closed vs total tracked volume
                </span>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-2 flex justify-between text-[11px] font-medium text-muted">
                <span>Won ({wonShare}%)</span>
                <span>Open ({100 - wonShare}%)</span>
              </div>
              <div className="flex h-2 w-full overflow-hidden rounded-full bg-surface-sand">
                <div
                  className="bg-teal transition-all duration-500"
                  style={{ width: `${wonShare}%` }}
                />
                <div
                  className="bg-primary transition-all duration-500"
                  style={{ width: `${100 - wonShare}%` }}
                />
              </div>
            </div>
          </div>

          <ChartCard
            title="Pipeline Momentum (7 days)"
            subtitle="Open vs won value in ₹ Lakh"
            className="lg:col-span-7"
          >
            <div className="h-[190px] w-full">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={velocityData}>
                    <defs>
                      <linearGradient id="pipeGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={TOKENS.color.primary} stopOpacity={0.22} />
                        <stop offset="95%" stopColor={TOKENS.color.primary} stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="wonGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={TOKENS.color.teal} stopOpacity={0.2} />
                        <stop offset="95%" stopColor={TOKENS.color.teal} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="day"
                      tick={{ fill: TOKENS.color.muted, fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: TOKENS.color.muted, fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `₹${v}L`}
                      width={46}
                    />
                    <Tooltip
                      formatter={(val) => [`₹${val}L`, ""]}
                      contentStyle={{
                        backgroundColor: TOKENS.color.surface,
                        border: `1px solid ${TOKENS.color.borderStrong}`,
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="pipeline"
                      name="Open Pipeline"
                      stroke={TOKENS.color.primary}
                      strokeWidth={2}
                      fill="url(#pipeGrad)"
                    />
                    <Area
                      type="monotone"
                      dataKey="won"
                      name="Won Revenue"
                      stroke={TOKENS.color.teal}
                      strokeWidth={2}
                      fill="url(#wonGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full rounded-lg bg-surface-tint animate-pulse" />
              )}
            </div>
          </ChartCard>
        </div>

        <KpiRow />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <FunnelChart />
          </div>
          <div className="lg:col-span-6">
            <SourceChart />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ChartCard
            title="AI Score Distribution"
            subtitle="Live Hot / Warm / Cold mix"
            className="lg:col-span-4"
          >
            <div className="space-y-4">
              {[
                { label: "Hot (76–100)", count: hotCount, tone: "danger" as const },
                { label: "Warm (48–75)", count: warmCount, tone: "orange" as const },
                { label: "Cold (<48)", count: coldCount, tone: "ink" as const },
              ].map((b) => {
                const pct = Math.round((b.count / total) * 100);
                return (
                  <div key={b.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-ink">{b.label}</span>
                      <span className="tabular font-semibold text-ink">
                        {b.count}{" "}
                        <span className="font-normal text-muted">({pct}%)</span>
                      </span>
                    </div>
                    <ProgressBar value={pct} tone={b.tone} height="sm" />
                  </div>
                );
              })}
            </div>
          </ChartCard>

          <ChartCard
            title="Advisor Capacity & Revenue"
            subtitle="Active load vs won deals"
            className="lg:col-span-8"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {repStats.map(({ rep, activeCount, wonCount, wonValue }) => {
                const loadPct = Math.min(
                  100,
                  Math.round((activeCount / Math.max(1, rep.capacity)) * 100)
                );
                return (
                  <div
                    key={rep.id}
                    className="rounded-[10px] border border-border bg-surface-elevated p-3.5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Avatar
                          name={rep.name}
                          initials={rep.initials}
                          tone={rep.accentTone}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-semibold text-ink">
                            {rep.name}
                          </p>
                          <p className="text-[11px] text-muted tabular">
                            {activeCount}/{rep.capacity} active · {wonCount} won
                          </p>
                        </div>
                      </div>
                      <span className="font-display text-sm font-semibold tabular text-teal shrink-0">
                        {formatINRCompact(wonValue)}
                      </span>
                    </div>
                    <ProgressBar
                      value={loadPct}
                      tone={loadPct > 80 ? "danger" : "orange"}
                      height="sm"
                    />
                  </div>
                );
              })}
            </div>
          </ChartCard>
        </div>

        {/* Recent Leads with Side-Peek trigger */}
        <ChartCard
          title="Recent Leads"
          subtitle="Click any row for instant side-peek, or open full workspace"
          action={
            <Link href="/leads">
              <Button variant="ghost" size="sm">
                View inbox
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          }
        >
          <div className="divide-y divide-border/80">
            {recentLeads.map((l) => (
              <div
                key={l.id}
                onClick={() => setPeekId(l.id)}
                className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0 transition-colors hover:bg-surface-tint/60 rounded-[8px] px-2 -mx-2 cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-[13.5px] font-semibold text-ink">{l.name}</p>
                  <p className="text-xs text-muted">
                    {l.interest} · {l.city} · {l.source}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <ScoreBadge score={l.score} band={l.band} compact />
                  <Badge tone={l.stage === "Won" ? "teal" : "orange"} dot>
                    {l.stage}
                  </Badge>
                  <span className="font-display text-xs font-semibold tabular text-ink w-16 text-right">
                    {formatINRCompact(l.dealValue)}
                  </span>
                  <span className="hidden text-[11px] text-muted tabular w-16 text-right sm:inline">
                    {formatRelativeTime(l.createdAt)}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(`/leads/${l.id}`);
                    }}
                    aria-label={`Open full profile for ${l.name}`}
                    className="rounded-[6px] p-1 text-muted hover:bg-surface hover:text-ink cursor-pointer"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      <LeadQuickDrawer leadId={peekId} onClose={() => setPeekId(null)} />
    </AppShell>
  );
}
