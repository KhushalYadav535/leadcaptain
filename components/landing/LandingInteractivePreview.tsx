"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCheck } from "lucide-react";
import { ScoreRing } from "@/components/atoms/ScoreRing";

const TABS = [
  { id: "capture", num: "01", label: "Capture", href: "/capture" },
  { id: "qualify", num: "02", label: "Qualify", href: "/settings" },
  { id: "whatsapp", num: "03", label: "WhatsApp", href: "/leads/LD-2041" },
  { id: "pipeline", num: "04", label: "Pipeline", href: "/pipeline" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function LandingInteractivePreview() {
  const [active, setActive] = useState<TabId>("capture");
  const current = TABS.find((t) => t.id === active) ?? TABS[0];

  return (
    <section id="product" className="bg-surface-tint/60 py-20 sm:py-28 border-b border-border">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-lg">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Product preview
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[38px]">
              One calm workspace for the entire lead journey.
            </h2>
          </div>

          <div
            className="flex gap-6 border-b border-border-strong overflow-x-auto"
            role="tablist"
            aria-label="Product walkthrough"
          >
            {TABS.map((tab) => {
              const isActive = tab.id === active;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(tab.id)}
                  className={`relative pb-3 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span className="font-mono text-[10px] mr-1.5 text-muted">
                    {tab.num}
                  </span>
                  {tab.label}
                  {isActive && (
                    <motion.span
                      layoutId="product-tab-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-ink"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp Linear/Attio-style flat product plate */}
        <div className="mt-10 overflow-hidden rounded-[12px] border border-border-strong/80 bg-surface shadow-[var(--shadow-warm-md)]">
          <div className="flex items-center justify-between border-b border-border bg-surface-elevated px-5 py-3 text-[11px]">
            <div className="flex items-center gap-2 font-mono text-muted">
              <span>Sentient Digital</span>
              <span className="text-border-strong">/</span>
              <span className="text-ink font-medium">{current.label}</span>
            </div>
            <Link
              href={current.href}
              className="inline-flex items-center gap-1 font-medium text-ink hover:text-primary transition-colors"
            >
              Open interactive view
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="min-h-[340px] p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {active === "capture" && (
                <motion.div
                  key="capture"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-border text-[11px] font-medium text-muted">
                          <th className="pb-3 font-medium">Lead</th>
                          <th className="pb-3 font-medium">Channel</th>
                          <th className="pb-3 font-medium">Project</th>
                          <th className="pb-3 font-medium">City</th>
                          <th className="pb-3 font-medium text-right">Budget</th>
                          <th className="pb-3 font-medium text-right">Reply</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/80">
                        {[
                          { name: "Ananya Rao", phone: "+91 98XXX XX412", ch: "Referral", proj: "Island Kitchen", city: "Bengaluru", val: "₹7,40,000", sla: "16s" },
                          { name: "Vikramaditya Singh", phone: "+91 99XXX XX804", ch: "Google Ads", proj: "Full 3BHK", city: "Mumbai", val: "₹8,20,000", sla: "22s" },
                          { name: "Neha Deshmukh", phone: "+91 97XXX XX219", ch: "WhatsApp", proj: "L-Shape Kitchen", city: "Pune", val: "₹3,80,000", sla: "19s" },
                          { name: "Aditi Sengupta", phone: "+91 96XXX XX552", ch: "Referral", proj: "Full 3BHK", city: "Mumbai", val: "₹6,90,000", sla: "25s" },
                          { name: "Pooja Joshi", phone: "+91 98XXX XX618", ch: "Website Form", proj: "Living & Dining", city: "Pune", val: "₹2,70,000", sla: "27s" },
                        ].map((row) => (
                          <tr key={row.name} className="hover:bg-surface-elevated transition-colors">
                            <td className="py-3.5 pr-4">
                              <p className="font-semibold text-ink">{row.name}</p>
                              <p className="text-[11px] text-muted tabular">{row.phone}</p>
                            </td>
                            <td className="py-3.5 pr-4 text-ink-soft">{row.ch}</td>
                            <td className="py-3.5 pr-4 text-ink-soft">{row.proj}</td>
                            <td className="py-3.5 pr-4 text-ink-soft">{row.city}</td>
                            <td className="py-3.5 pr-4 text-right font-semibold tabular text-ink">
                              {row.val}
                            </td>
                            <td className="py-3.5 text-right font-mono text-[12px] text-teal font-medium">
                              {row.sla}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}

              {active === "qualify" && (
                <motion.div
                  key="qualify"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 items-center gap-10 md:grid-cols-12"
                >
                  <div className="md:col-span-4 flex flex-col items-center md:border-r md:border-border md:pr-8">
                    <ScoreRing score={94} size={136} strokeWidth={7} showLabel />
                    <p className="mt-4 text-sm font-semibold text-ink">Ananya Rao</p>
                    <p className="text-xs text-muted">High-priority interior brief</p>
                  </div>
                  <div className="md:col-span-8">
                    <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Score composition — editable in Settings
                    </p>
                    <div className="divide-y divide-border border-y border-border text-[13.5px]">
                      {[
                        { k: "Budget within ₹2L–₹8L target", v: "+28" },
                        { k: "Bengaluru design studio served", v: "+20" },
                        { k: "Intent signals: possession, floorplan", v: "+24" },
                        { k: "Referral source quality multiplier", v: "+18" },
                        { k: "Verified contact & complete brief", v: "+4" },
                      ].map((row) => (
                        <div key={row.k} className="flex items-center justify-between py-3">
                          <span className="text-ink-soft">{row.k}</span>
                          <span className="font-mono font-semibold tabular text-primary">
                            {row.v}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {active === "whatsapp" && (
                <motion.div
                  key="whatsapp"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mx-auto max-w-2xl space-y-4 rounded-[10px] border border-border bg-whatsapp/60 p-6"
                >
                  <div className="flex items-center justify-between border-b border-teal/15 pb-3 text-xs">
                    <span className="font-semibold text-ink">
                      Ananya Rao · +91 98XXX XX412
                    </span>
                    <span className="text-teal font-medium">Assigned to Priya Sharma</span>
                  </div>
                  <div className="max-w-[78%] rounded-[10px] rounded-tl-[2px] border border-border bg-surface p-3.5 text-[13px] leading-relaxed text-ink">
                    My neighbour recommended you. Looking for an island kitchen for our
                    3BHK in Indiranagar — budget around ₹7.4L.
                  </div>
                  <div className="ml-auto max-w-[82%] rounded-[10px] rounded-tr-[2px] border border-teal/20 bg-whatsapp-bubble p-3.5 text-[13px] leading-relaxed text-ink">
                    <p>
                      Namaste Ananya — I&apos;m Priya&apos;s assistant at the Bengaluru
                      studio. Since you already have possession, would Saturday 11 AM or
                      4 PM work for a brief layout review?
                    </p>
                    <div className="mt-1.5 flex items-center justify-end gap-1 text-[10px] text-teal font-medium">
                      <span>Automated reply · 16s</span>
                      <CheckCheck className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </motion.div>
              )}

              {active === "pipeline" && (
                <motion.div
                  key="pipeline"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-3"
                >
                  {[
                    {
                      stage: "Qualified",
                      total: "₹6.7L",
                      items: [
                        { name: "Neha Deshmukh", meta: "Pune · Kitchen", val: "₹4.1L" },
                        { name: "Meghna Krishnan", meta: "Bengaluru · Study", val: "₹2.6L" },
                      ],
                    },
                    {
                      stage: "Negotiation",
                      total: "₹13.0L",
                      items: [
                        { name: "Ananya Rao", meta: "Bengaluru · Island", val: "₹7.6L" },
                        { name: "Shreya Iyer", meta: "Chennai · Kitchen", val: "₹5.4L" },
                      ],
                    },
                    {
                      stage: "Won",
                      total: "₹20.1L",
                      won: true,
                      items: [
                        { name: "Suresh Reddy", meta: "Hyderabad · Villa", val: "₹9.6L" },
                        { name: "Karthik S.", meta: "Chennai · 2BHK", val: "₹5.9L" },
                      ],
                    },
                  ].map((col) => (
                    <div
                      key={col.stage}
                      className={`rounded-[10px] border p-4 ${
                        col.won
                          ? "border-teal/30 bg-teal-soft/35"
                          : "border-border bg-surface-elevated"
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between text-xs">
                        <span className="font-semibold text-ink">{col.stage}</span>
                        <span className="font-mono font-semibold tabular text-muted">
                          {col.total}
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        {col.items.map((it) => (
                          <div
                            key={it.name}
                            className="rounded-[8px] border border-border bg-surface p-3 shadow-[var(--shadow-warm-sm)]"
                          >
                            <p className="text-[13px] font-semibold text-ink">
                              {it.name}
                            </p>
                            <div className="mt-1 flex items-center justify-between text-[11px] text-muted">
                              <span>{it.meta}</span>
                              <span className="font-semibold tabular text-ink">
                                {it.val}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
