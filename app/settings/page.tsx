"use client";

import { useMemo, useState } from "react";
import { RotateCcw, SlidersHorizontal, Sparkles } from "lucide-react";
import { useDemoStore } from "@/lib/store";
import { computeLeadScore } from "@/lib/leads";
import { type AssignStrategy, type ScoringWeights } from "@/lib/types";
import { AppShell } from "@/components/templates/AppShell";
import { PageHeader } from "@/components/templates/PageHeader";
import { Input } from "@/components/atoms/Input";
import { Select } from "@/components/atoms/Select";
import { Button } from "@/components/atoms/Button";
import { ScoreRing } from "@/components/atoms/ScoreRing";
import { Badge } from "@/components/atoms/Badge";

const WEIGHT_META: Array<{
  key: keyof ScoringWeights;
  label: string;
  desc: string;
}> = [
  {
    key: "budget",
    label: "Budget Fit Weight",
    desc: "Prioritize leads matching ₹2L–₹8L home-interior ticket range.",
  },
  {
    key: "intent",
    label: "Intent Keywords Weight",
    desc: "Boost leads mentioning possession, floorplan, urgent, or turnkey.",
  },
  {
    key: "source",
    label: "Channel Quality Weight",
    desc: "Reward referrals, walk-ins, and WhatsApp inquiries.",
  },
  {
    key: "city",
    label: "Served City Weight",
    desc: "Weight leads inside active design-studio cities higher.",
  },
];

export default function SettingsPage() {
  const settings = useDemoStore((s) => s.settings);
  const updateCompanyName = useDemoStore((s) => s.updateCompanyName);
  const updateScoringWeights = useDemoStore((s) => s.updateScoringWeights);
  const updateAssignStrategy = useDemoStore((s) => s.updateAssignStrategy);
  const updateBusinessHours = useDemoStore((s) => s.updateBusinessHours);
  const resetDemoData = useDemoStore((s) => s.resetDemoData);
  const pushToast = useDemoStore((s) => s.pushToast);

  const [confirmReset, setConfirmReset] = useState(false);

  // Live sample score preview reacting in real time to slider adjustments
  const preview = useMemo(
    () =>
      computeLeadScore(
        {
          budget: 480000,
          city: "Bengaluru",
          source: "Meta Ads",
          interest: "Modular Kitchen (Island)",
          intentNote: "Flat possession next month; share acrylic quote.",
          email: "sample@example.in",
        },
        settings
      ),
    [settings]
  );

  return (
    <AppShell>
      <PageHeader
        eyebrow="Workspace Controls"
        title={
          <>
            Demo{" "}
            <span className="font-serif italic font-normal text-primary text-[1.1em]">
              Settings
            </span>
          </>
        }
        description="Every slider and routing strategy here genuinely changes how Live Capture scores and assigns incoming leads."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {/* Brand & Hours */}
          <div className="rounded-[20px] border border-border bg-surface p-6 shadow-[var(--shadow-warm-sm)] space-y-4">
            <h2 className="font-display text-lg font-extrabold text-ink">
              Workspace Identity &amp; Routing
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-ink-soft">
                  Company Name (header &amp; templates)
                </label>
                <Input
                  value={settings.companyName}
                  onChange={(e) => updateCompanyName(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-ink-soft">
                  Auto-Assign Strategy
                </label>
                <Select
                  value={settings.assignStrategy}
                  onChange={(e) =>
                    updateAssignStrategy(e.target.value as AssignStrategy)
                  }
                  className="mt-1.5"
                >
                  <option value="round-robin">Round-robin (equal turns)</option>
                  <option value="least-loaded">Least loaded (capacity ratio)</option>
                  <option value="top-performer">Top performer (highest win %)</option>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-sm">
              <div>
                <label className="text-xs font-semibold text-ink-soft">
                  Business Hours Start
                </label>
                <Input
                  type="time"
                  value={settings.businessHoursStart}
                  onChange={(e) =>
                    updateBusinessHours(e.target.value, settings.businessHoursEnd)
                  }
                  className="mt-1.5 tabular"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-ink-soft">
                  Business Hours End
                </label>
                <Input
                  type="time"
                  value={settings.businessHoursEnd}
                  onChange={(e) =>
                    updateBusinessHours(
                      settings.businessHoursStart,
                      e.target.value
                    )
                  }
                  className="mt-1.5 tabular"
                />
              </div>
            </div>
          </div>

          {/* Scoring weights sliders */}
          <div className="rounded-[20px] border border-border bg-surface p-6 shadow-[var(--shadow-warm-sm)] space-y-5">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-primary" />
              <h2 className="font-display text-lg font-extrabold text-ink">
                AI Lead Scoring Weights
              </h2>
            </div>

            <div className="space-y-4">
              {WEIGHT_META.map((item) => {
                const value = settings.scoringWeights[item.key];
                return (
                  <div
                    key={item.key}
                    className="rounded-[14px] border border-border bg-surface-elevated p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-display text-sm font-bold text-ink">
                          {item.label}
                        </p>
                        <p className="text-xs text-muted">{item.desc}</p>
                      </div>
                      <span className="rounded-full bg-surface-tint px-3 py-1 font-mono text-xs font-bold tabular text-primary-deep">
                        {value.toFixed(1)}×
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={2.0}
                      step={0.1}
                      value={value}
                      aria-label={item.label}
                      onChange={(e) =>
                        updateScoringWeights({
                          [item.key]: Number(e.target.value),
                        })
                      }
                      className="mt-3 w-full accent-primary cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reset Demo Data */}
          <div className="rounded-[20px] border border-danger/25 bg-danger-soft/35 p-6">
            <h2 className="font-display text-base font-extrabold text-ink">
              Reset Demo Data
            </h2>
            <p className="mt-1 text-xs text-ink-soft">
              Restores the original 14 Indian home-interior leads, 4 campaigns, 5
              automations, and default scoring weights in{" "}
              <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px]">
                sd-growth-demo-v1
              </code>
              .
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {confirmReset ? (
                <>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => {
                      resetDemoData();
                      setConfirmReset(false);
                    }}
                  >
                    Yes, restore seed data
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setConfirmReset(false)}
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => setConfirmReset(true)}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Demo Data
                </Button>
              )}
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  updateScoringWeights({
                    budget: 1,
                    intent: 1,
                    source: 1,
                    city: 1,
                  });
                  pushToast({
                    title: "Weights reset to 1.0× defaults",
                    variant: "info",
                  });
                }}
              >
                Reset Sliders Only
              </Button>
            </div>
          </div>
        </div>

        {/* Live score preview card */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-[20px] border border-primary/25 bg-surface-tint/65 p-6 shadow-[var(--shadow-warm-md)]">
            <div className="flex items-center gap-2 text-primary-deep">
              <Sparkles className="h-4 w-4" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em]">
                Live Formula Preview
              </span>
            </div>
            <p className="mt-2 text-xs text-ink-soft">
              Sample lead: Bengaluru · Meta Ads · Island Kitchen · ₹4,80,000
            </p>
            <div className="my-5 flex items-center justify-center">
              <ScoreRing score={preview.score} size={112} strokeWidth={8} showLabel />
            </div>
            <div className="flex justify-center mb-4">
              <Badge
                tone={
                  preview.band === "Hot"
                    ? "danger"
                    : preview.band === "Warm"
                    ? "orange"
                    : "muted"
                }
              >
                {preview.band} Priority Band
              </Badge>
            </div>
            <ul className="space-y-2 text-xs">
              {preview.reasons.map((r, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between rounded-[10px] bg-surface border border-border px-3 py-2"
                >
                  <span className="text-ink-soft truncate pr-2">{r.label}</span>
                  <span className="font-display font-bold tabular text-primary-deep shrink-0">
                    +{r.points}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
