"use client";

import { useEffect } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCheck, MapPin, Phone, X } from "lucide-react";
import { useDemoStore } from "@/lib/store";
import { LEAD_STAGES, type LeadStage } from "@/lib/types";
import { TOKENS } from "@/lib/tokens";
import { ScoreRing } from "@/components/atoms/ScoreRing";
import { SourceBadge } from "@/components/molecules/SourceBadge";
import { Button } from "@/components/atoms/Button";
import { cn, formatINR, formatShortTime } from "@/lib/utils";

/**
 * Attio/Clay-style side-peek quick inspector drawer.
 * Lets users inspect score breakdown, change stage (with Undo), and preview
 * WhatsApp threads without losing place in tables or dashboards.
 */
export function LeadQuickDrawer({
  leadId,
  onClose,
}: {
  leadId: string | null;
  onClose: () => void;
}) {
  const lead = useDemoStore((s) =>
    leadId ? s.leads.find((l) => l.id === leadId) : undefined
  );
  const reps = useDemoStore((s) => s.reps);
  const moveLeadStage = useDemoStore((s) => s.moveLeadStage);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [onClose]);

  const rep = lead ? reps.find((r) => r.id === lead.assignedRepId) : undefined;

  const handleStage = (stage: LeadStage) => {
    if (!lead) return;
    moveLeadStage(lead.id, stage);
    if (stage === "Won") {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (!reduced) {
        confetti({
          particleCount: 55,
          spread: 60,
          origin: { x: 0.8, y: 0.5 },
          colors: [...TOKENS.confetti],
        });
      }
    }
  };

  return (
    <AnimatePresence>
      {lead && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[95] flex justify-end bg-ink/25 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            onClick={(e) => e.stopPropagation()}
            aria-label={`Quick view ${lead.name}`}
            className="flex h-full w-full max-w-[430px] flex-col border-l border-border-strong bg-surface shadow-[var(--shadow-warm-lg)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {lead.id} · Quick Peek
                </p>
                <h2 className="mt-0.5 truncate font-display text-lg font-semibold text-ink">
                  {lead.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="rounded-[6px] p-1.5 text-muted hover:bg-surface-tint hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
              {/* Top overview */}
              <div className="flex items-center justify-between gap-4 rounded-[10px] border border-border bg-surface-elevated p-4">
                <div className="space-y-1.5 min-w-0">
                  <SourceBadge source={lead.source} />
                  <p className="text-[13px] font-medium text-ink truncate">
                    {lead.interest}
                  </p>
                  <p className="font-display text-xl font-semibold tabular text-ink">
                    {formatINR(lead.dealValue)}
                  </p>
                </div>
                <ScoreRing score={lead.score} size={74} strokeWidth={6} showLabel />
              </div>

              {/* Meta */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-[8px] border border-border px-3 py-2.5">
                  <p className="text-muted flex items-center gap-1">
                    <Phone className="h-3 w-3" /> Phone
                  </p>
                  <p className="mt-1 font-medium tabular text-ink">
                    {lead.phoneMasked}
                  </p>
                </div>
                <div className="rounded-[8px] border border-border px-3 py-2.5">
                  <p className="text-muted flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> City / Advisor
                  </p>
                  <p className="mt-1 font-medium text-ink truncate">
                    {lead.city} · {rep?.name.split(" ")[0] ?? "—"}
                  </p>
                </div>
              </div>

              {/* Quick stage pills */}
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Stage (Undoable)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {LEAD_STAGES.map((st) => {
                    const active = st === lead.stage;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => handleStage(st)}
                        className={cn(
                          "rounded-[6px] border px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer",
                          active && st === "Won" && "bg-teal border-teal text-white",
                          active && st === "Lost" && "bg-ink border-ink text-canvas",
                          active &&
                            st !== "Won" &&
                            st !== "Lost" &&
                            "bg-primary border-primary text-white",
                          !active &&
                            "bg-surface border-border-strong text-ink-soft hover:border-ink/40"
                        )}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Score breakdown */}
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  AI Score Factors
                </p>
                <div className="divide-y divide-border border-y border-border text-xs">
                  {lead.scoreReasons.map((r, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between py-2.5"
                    >
                      <span className="text-ink-soft pr-2">{r.label}</span>
                      <span className="font-mono font-semibold tabular text-primary shrink-0">
                        +{r.points}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp latest messages */}
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Recent WhatsApp Thread
                </p>
                {lead.messages.length === 0 ? (
                  <p className="rounded-[8px] border border-dashed border-border-strong bg-surface-elevated p-4 text-xs text-muted">
                    No messages logged yet. Open full workspace to draft an AI reply.
                  </p>
                ) : (
                  <div className="space-y-2 rounded-[10px] border border-teal/20 bg-whatsapp/60 p-3">
                    {lead.messages.slice(-3).map((m) => (
                      <div
                        key={m.id}
                        className={cn(
                          "max-w-[88%] rounded-[8px] px-3 py-2 text-xs leading-relaxed",
                          m.sender === "lead"
                            ? "bg-surface border border-border text-ink"
                            : "ml-auto bg-whatsapp-bubble border border-teal/15 text-ink"
                        )}
                      >
                        <p>{m.text}</p>
                        <p className="mt-1 flex items-center justify-end gap-1 text-[10px] text-muted tabular">
                          {formatShortTime(m.timestamp)}
                          {m.sender !== "lead" && (
                            <CheckCheck className="h-3 w-3 text-teal" />
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Footer CTA */}
            <div className="flex items-center justify-between border-t border-border bg-surface-elevated px-5 py-3.5">
              <Button variant="secondary" size="sm" onClick={onClose}>
                Close
              </Button>
              <Link href={`/leads/${lead.id}`} onClick={onClose}>
                <Button variant="dark" size="sm">
                  Open full workspace
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
