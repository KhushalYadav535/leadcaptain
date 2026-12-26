"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

const FAQS = [
  {
    q: "Do I need a WhatsApp Business API account to test this demo?",
    a: "No. Everything runs locally in your browser with simulated WhatsApp threads and localStorage persistence. In production, Sentient Digital connects directly to your verified Meta Cloud API or BSP.",
  },
  {
    q: "Can it integrate with HubSpot, Zoho, LeadSquared, or Google Sheets?",
    a: "Yes. Scoring and routing logic is isolated inside lib/leads.ts so webhooks, CRM syncs, and ad-account connectors can attach without rewriting the UI layer.",
  },
  {
    q: "Does it handle Hindi or Hinglish WhatsApp conversations?",
    a: "Yes. Production assistants detect English, Hindi, and Hinglish naturally, replying in the buyer's preferred language while capturing intent, city, and budget.",
  },
  {
    q: "How are customer phone numbers protected?",
    a: "All demo records mask middle digits (+91 98XXX XX412) across views and CSV exports. Production workspaces add RBAC, audit trails, and region-locked storage.",
  },
  {
    q: "How is the Growth & Revenue Suite priced?",
    a: "Pricing scales with monthly lead volume and enabled channels. Launch the demo to evaluate the workflow, then reach out at sentientdigital.in for a scoped quote.",
  },
];

export function LandingFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-border bg-surface-elevated py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            Questions
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[36px]">
            Frequently asked.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            Straightforward answers on setup, privacy, integrations, and rollout.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border lg:col-span-8">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left cursor-pointer group"
                >
                  <span className="font-display text-[15.5px] font-semibold text-ink group-hover:text-primary transition-colors">
                    {item.q}
                  </span>
                  <span className="shrink-0 text-muted group-hover:text-ink transition-colors">
                    {isOpen ? (
                      <Minus className="h-4 w-4 text-primary" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-8 text-[14.5px] leading-[1.68] text-ink-soft">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
