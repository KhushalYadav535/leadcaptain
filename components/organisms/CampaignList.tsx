"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Pause, Play, Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useDemoStore } from "@/lib/store";
import { type Campaign } from "@/lib/types";
import { TOKENS } from "@/lib/tokens";
import { ChartCard } from "@/components/molecules/ChartCard";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import { Select } from "@/components/atoms/Select";
import { formatINR, formatINRCompact } from "@/lib/utils";

export function CampaignList() {
  const campaigns = useDemoStore((s) => s.campaigns);
  const toggleCampaignStatus = useDemoStore((s) => s.toggleCampaignStatus);
  const createCampaign = useDemoStore((s) => s.createCampaign);
  const updateCampaignSpend = useDemoStore((s) => s.updateCampaignSpend);

  const [mounted, setMounted] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [channel, setChannel] = useState<Campaign["channel"]>("Meta Lead Ads");
  const [spend, setSpend] = useState("75000");

  useEffect(() => {
    setMounted(true);
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createCampaign({
      name,
      channel,
      spend: Number(spend) || 50000,
    });
    setName("");
    setSpend("75000");
    setModalOpen(false);
  };

  const chartData = campaigns.map((c) => ({
    name: c.name.split("—")[0].trim().slice(0, 14),
    leads: c.leads,
    qualified: c.qualified,
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" />
          New Campaign
        </Button>
      </div>

      {/* Campaign Cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {campaigns.map((c) => {
          const cpl = c.leads > 0 ? Math.round(c.spend / c.leads) : 0;
          const conv = c.leads > 0 ? Math.round((c.qualified / c.leads) * 100) : 0;
          const roas = c.spend > 0 ? (c.wonRevenue / c.spend).toFixed(1) : "0.0";

          return (
            <div
              key={c.id}
              className="rounded-[18px] border border-border bg-surface p-5 shadow-[var(--shadow-warm-sm)] transition-shadow hover:shadow-[var(--shadow-warm-md)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge tone={c.status === "Active" ? "teal" : "muted"} dot>
                      {c.status}
                    </Badge>
                    <span className="text-[11px] font-medium text-muted">
                      {c.channel}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-extrabold text-ink">
                    {c.name}
                  </h3>
                </div>
                <Button
                  variant={c.status === "Active" ? "secondary" : "teal"}
                  size="sm"
                  onClick={() => toggleCampaignStatus(c.id)}
                >
                  {c.status === "Active" ? (
                    <>
                      <Pause className="h-3.5 w-3.5" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" /> Resume
                    </>
                  )}
                </Button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-[12px] bg-surface-elevated p-3 border border-border/70">
                  <p className="text-[10px] uppercase tracking-wider text-muted">Leads</p>
                  <p className="mt-1 font-display text-lg font-extrabold tabular text-ink">
                    {c.leads}
                  </p>
                </div>
                <div className="rounded-[12px] bg-surface-elevated p-3 border border-border/70">
                  <p className="text-[10px] uppercase tracking-wider text-muted">CPL</p>
                  <p className="mt-1 font-display text-lg font-extrabold tabular text-ink">
                    {cpl ? formatINR(cpl) : "—"}
                  </p>
                </div>
                <div className="rounded-[12px] bg-surface-elevated p-3 border border-border/70">
                  <p className="text-[10px] uppercase tracking-wider text-muted">Qual %</p>
                  <p className="mt-1 font-display text-lg font-extrabold tabular text-primary-deep">
                    {conv}%
                  </p>
                </div>
                <div className="rounded-[12px] bg-teal-soft/50 p-3 border border-teal/20">
                  <p className="text-[10px] uppercase tracking-wider text-teal">ROAS</p>
                  <p className="mt-1 font-display text-lg font-extrabold tabular text-teal">
                    {roas}×
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3.5 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-muted">Monthly budget:</span>
                  <input
                    type="number"
                    defaultValue={c.spend}
                    onBlur={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val) && val !== c.spend) {
                        updateCampaignSpend(c.id, val);
                      }
                    }}
                    aria-label={`Budget for ${c.name}`}
                    className="h-8 w-28 rounded-[8px] border border-border-strong bg-surface-elevated px-2.5 font-display font-bold tabular text-ink focus:border-primary focus:outline-none"
                  />
                </div>
                <span className="text-muted">
                  Won rev:{" "}
                  <strong className="font-display text-ink tabular">
                    {formatINRCompact(c.wonRevenue)}
                  </strong>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Leads per Campaign Bar Chart */}
      <ChartCard
        title="Leads & Qualified Volume by Campaign"
        subtitle="Compare channel efficiency at a glance"
      >
        <div className="h-[260px] w-full">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke={TOKENS.color.border} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: TOKENS.color.muted, fontSize: 12 }}
                  axisLine={{ stroke: TOKENS.color.borderStrong }}
                />
                <YAxis
                  tick={{ fill: TOKENS.color.muted, fontSize: 12 }}
                  axisLine={{ stroke: TOKENS.color.borderStrong }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: TOKENS.color.surface,
                    border: `1px solid ${TOKENS.color.borderStrong}`,
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                />
                <Bar
                  dataKey="leads"
                  name="Total Leads"
                  fill={TOKENS.color.primary}
                  radius={[8, 8, 0, 0]}
                />
                <Bar
                  dataKey="qualified"
                  name="Qualified"
                  fill={TOKENS.color.teal}
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full rounded-xl bg-surface-tint/60 animate-pulse" />
          )}
        </div>
      </ChartCard>

      {/* Create Campaign Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
            onClick={() => setModalOpen(false)}
          >
            <motion.form
              onSubmit={handleCreate}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="w-full max-w-md rounded-[20px] border border-border bg-surface p-6 shadow-[var(--shadow-warm-lg)] space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-ink">
                    Launch New Campaign
                  </h3>
                  <p className="text-xs text-muted">
                    Added immediately to local demo tracking.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-1.5 text-muted hover:bg-surface-tint cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div>
                <label className="text-xs font-semibold text-ink-soft">
                  Campaign Name
                </label>
                <Input
                  required
                  placeholder="e.g. Meta Diwali Kitchen Offer"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-ink-soft">
                  Channel
                </label>
                <Select
                  value={channel}
                  onChange={(e) =>
                    setChannel(e.target.value as Campaign["channel"])
                  }
                  className="mt-1.5"
                >
                  <option value="Meta Lead Ads">Meta Lead Ads</option>
                  <option value="Google Search">Google Search</option>
                  <option value="WhatsApp Broadcast">WhatsApp Broadcast</option>
                  <option value="Referral">Referral</option>
                </Select>
              </div>

              <div>
                <label className="text-xs font-semibold text-ink-soft">
                  Budget (INR)
                </label>
                <Input
                  type="number"
                  min={5000}
                  step={5000}
                  value={spend}
                  onChange={(e) => setSpend(e.target.value)}
                  className="mt-1.5 tabular"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  Create Campaign
                </Button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
