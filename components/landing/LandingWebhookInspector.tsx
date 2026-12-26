"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ChannelKey = "meta" | "web" | "whatsapp";

const PAYLOADS: Record<
  ChannelKey,
  {
    label: string;
    rawJson: string;
    enriched: {
      id: string;
      name: string;
      phoneMasked: string;
      score: string;
      band: "Hot" | "Warm";
      rep: string;
      action: string;
      latency: string;
    };
  }
> = {
  meta: {
    label: "Meta Lead Ad",
    rawJson: `{
  "source": "meta_leadgen",
  "full_name": "Ananya Rao",
  "city": "Bengaluru",
  "project": "Island Modular Kitchen",
  "budget_inr": 740000,
  "note": "Possession received, floorplan ready"
}`,
    enriched: {
      id: "LD-2041",
      name: "Ananya Rao",
      phoneMasked: "+91 98XXX XX412",
      score: "94 / 100",
      band: "Hot",
      rep: "Priya Sharma (44% win)",
      action: "WhatsApp template sent + Rep alerted",
      latency: "16s total",
    },
  },
  web: {
    label: "Website Form",
    rawJson: `{
  "source": "website_embed",
  "full_name": "Pooja Joshi",
  "city": "Pune",
  "project": "Living & Dining Redesign",
  "budget_inr": 270000,
  "note": "TV unit & dining console inquiry"
}`,
    enriched: {
      id: "LD-2035",
      name: "Pooja Joshi",
      phoneMasked: "+91 98XXX XX618",
      score: "64 / 100",
      band: "Warm",
      rep: "Arjun Mehta (Round-robin)",
      action: "Welcome WhatsApp + Day 1/3/7 drip",
      latency: "21s total",
    },
  },
  whatsapp: {
    label: "WhatsApp Inbound",
    rawJson: `{
  "source": "whatsapp_cloud",
  "from_masked": "+91 97XXX XX219",
  "text": "L-shape matte kitchen in Baner?",
  "city_detected": "Pune",
  "intent": "quote_and_visit"
}`,
    enriched: {
      id: "LD-2039",
      name: "Neha Deshmukh",
      phoneMasked: "+91 97XXX XX219",
      score: "82 / 100",
      band: "Hot",
      rep: "Arjun Mehta (Pune studio)",
      action: "Instant ballpark quote + Saturday slot",
      latency: "14s total",
    },
  },
};

/**
 * Stripe / Attio-style Live Webhook → AI Enriched Lead Inspector.
 * Click any channel tab to see how messy inbound payloads transform into
 * structured, masked, scored, routed CRM records.
 */
export function LandingWebhookInspector() {
  const [channel, setChannel] = useState<ChannelKey>("meta");
  const [copied, setCopied] = useState(false);

  const data = PAYLOADS[channel];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(data.rawJson);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard optional in sandboxed contexts
    }
  };

  return (
    <section className="border-t border-border bg-surface-elevated py-24 sm:py-32">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Under the hood
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[38px]">
              Raw webhook in. Ready-to-close deal out.
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-[8px] border border-border-strong bg-surface p-1">
            {(["meta", "web", "whatsapp"] as ChannelKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setChannel(key)}
                className={cn(
                  "rounded-[6px] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  channel === key
                    ? "bg-ink text-canvas"
                    : "text-ink-soft hover:bg-surface-tint"
                )}
              >
                {PAYLOADS[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
          {/* Raw JSON Payload */}
          <div className="overflow-hidden rounded-[12px] border border-ink bg-ink text-canvas shadow-[var(--shadow-warm-md)] lg:col-span-5">
            <div className="flex items-center justify-between border-b border-canvas/15 px-4 py-2.5 text-[11px]">
              <span className="font-mono text-peach/85">POST /webhooks/lead</span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-[5px] bg-canvas/10 px-2 py-1 text-[10.5px] font-medium text-canvas hover:bg-canvas/20 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-teal-bright" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy
                  </>
                )}
              </button>
            </div>
            <AnimatePresence mode="wait">
              <motion.pre
                key={channel}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="overflow-x-auto p-5 font-mono text-[12px] leading-[1.7] text-peach"
              >
                {data.rawJson}
              </motion.pre>
            </AnimatePresence>
          </div>

          {/* Animated directional arrow connector */}
          <div className="flex items-center justify-center lg:col-span-2">
            <div className="flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3.5 py-2 font-mono text-[10.5px] font-medium text-primary shadow-[var(--shadow-warm-sm)]">
              <span>AI Transform</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* Enriched Structured CRM Card */}
          <div className="overflow-hidden rounded-[12px] border border-border-strong bg-surface shadow-[var(--shadow-warm-md)] lg:col-span-5">
            <div className="flex items-center justify-between border-b border-border bg-surface-elevated px-4 py-2.5 text-[11px]">
              <span className="font-mono font-medium text-ink">
                Normalized CRM Record
              </span>
              <span className="font-mono text-teal font-semibold">
                {data.enriched.latency}
              </span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={channel}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="divide-y divide-border p-5 text-[13px]"
              >
                {[
                  { k: "Record ID", v: data.enriched.id },
                  { k: "Lead", v: `${data.enriched.name} (${data.enriched.phoneMasked})` },
                  { k: "AI Score", v: `${data.enriched.score} · ${data.enriched.band}` },
                  { k: "Assigned Rep", v: data.enriched.rep },
                  { k: "Automation Fired", v: data.enriched.action },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
                  >
                    <span className="text-muted text-xs">{row.k}</span>
                    <span className="font-medium text-ink tabular text-right">
                      {row.v}
                    </span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
