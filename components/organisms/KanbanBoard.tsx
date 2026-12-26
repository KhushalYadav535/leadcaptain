"use client";

import { useEffect, useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useDemoStore } from "@/lib/store";
import {
  LEAD_SOURCES,
  LEAD_STAGES,
  LOST_REASONS,
  type LeadStage,
} from "@/lib/types";
import { TOKENS } from "@/lib/tokens";
import { LeadCard } from "@/components/molecules/LeadCard";
import { FilterBar } from "@/components/molecules/FilterBar";
import { Select } from "@/components/atoms/Select";
import { Button } from "@/components/atoms/Button";
import { cn, formatINRCompact } from "@/lib/utils";

const STAGE_TINTS: Record<LeadStage, string> = {
  New: "bg-amber-soft/35 border-amber/30",
  Contacted: "bg-surface-tint/65 border-primary/20",
  Qualified: "bg-surface-tint border-primary/25",
  "Proposal Sent": "bg-peach/25 border-primary/30",
  Negotiation: "bg-amber-soft/45 border-warning/30",
  Won: "bg-teal-soft/45 border-teal/30",
  Lost: "bg-cold-soft border-border-strong",
};

export function KanbanBoard() {
  const leads = useDemoStore((s) => s.leads);
  const reps = useDemoStore((s) => s.reps);
  const moveLeadStage = useDemoStore((s) => s.moveLeadStage);

  const [repFilter, setRepFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overStage, setOverStage] = useState<LeadStage | null>(null);
  const [lostModal, setLostModal] = useState<{
    leadId: string;
    leadName: string;
  } | null>(null);
  const [lostReason, setLostReason] = useState<string>(LOST_REASONS[0]);

  const repMap = useMemo(() => new Map(reps.map((r) => [r.id, r])), [reps]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLostModal(null);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  const filteredLeads = useMemo(() => {
    return leads.filter((l) => {
      if (repFilter !== "all" && l.assignedRepId !== repFilter) return false;
      if (sourceFilter !== "all" && l.source !== sourceFilter) return false;
      return true;
    });
  }, [leads, repFilter, sourceFilter]);

  const fireWonConfetti = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;
    confetti({
      particleCount: 65,
      spread: 68,
      origin: { y: 0.6 },
      colors: [...TOKENS.confetti],
    });
  };

  const commitStageChange = (leadId: string, stage: LeadStage) => {
    const lead = leads.find((l) => l.id === leadId);
    if (!lead || lead.stage === stage) return;
    if (stage === "Lost") {
      setLostModal({ leadId, leadName: lead.name });
      return;
    }
    moveLeadStage(leadId, stage);
    if (stage === "Won") {
      fireWonConfetti();
    }
  };

  const confirmLost = () => {
    if (!lostModal) return;
    moveLeadStage(lostModal.leadId, "Lost", lostReason);
    setLostModal(null);
  };

  return (
    <div className="space-y-4">
      <FilterBar>
        <span className="text-xs font-semibold text-muted mr-1">Filter board:</span>
        <Select
          aria-label="Filter pipeline by rep"
          value={repFilter}
          onChange={(e) => setRepFilter(e.target.value)}
          className="w-40"
        >
          <option value="all">All reps</option>
          {reps.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </Select>
        <Select
          aria-label="Filter pipeline by source"
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
          className="w-40"
        >
          <option value="all">All sources</option>
          {LEAD_SOURCES.map((src) => (
            <option key={src} value={src}>
              {src}
            </option>
          ))}
        </Select>
        <span className="ml-auto text-xs text-muted">
          Drag cards or use dropdown to move · Won celebrates 🎉
        </span>
      </FilterBar>

      {/* Horizontal scrollable Kanban board */}
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-3.5 min-w-max">
          {LEAD_STAGES.map((stage) => {
            const colLeads = filteredLeads.filter((l) => l.stage === stage);
            const colValue = colLeads.reduce((acc, l) => acc + l.dealValue, 0);
            const isOver = overStage === stage;

            return (
              <section
                key={stage}
                aria-label={`${stage} column`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setOverStage(stage);
                }}
                onDragLeave={() => setOverStage(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  const id = e.dataTransfer.getData("text/plain") || draggingId;
                  setOverStage(null);
                  setDraggingId(null);
                  if (id) commitStageChange(id, stage);
                }}
                className={cn(
                  "flex w-[274px] flex-col rounded-[16px] border p-3 transition-all duration-200 min-h-[420px]",
                  STAGE_TINTS[stage],
                  isOver && "ring-2 ring-primary scale-[1.01] shadow-[var(--shadow-glow-orange)]"
                )}
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: TOKENS.stageColor[stage] }}
                      />
                      <h2 className="font-display text-xs font-extrabold uppercase tracking-wider text-ink">
                        {stage}
                      </h2>
                    </div>
                    <p className="mt-0.5 text-[11px] font-semibold text-muted tabular">
                      {formatINRCompact(colValue)}
                    </p>
                  </div>
                  <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-surface px-1.5 font-display text-xs font-bold tabular text-ink shadow-[var(--shadow-warm-sm)]">
                    {colLeads.length}
                  </span>
                </div>

                <div className="flex-1 space-y-2.5">
                  {colLeads.map((lead) => (
                    <LeadCard
                      key={lead.id}
                      lead={lead}
                      rep={repMap.get(lead.assignedRepId)}
                      draggable
                      isDragging={draggingId === lead.id}
                      onDragStart={(e) => {
                        setDraggingId(lead.id);
                        e.dataTransfer.setData("text/plain", lead.id);
                        e.dataTransfer.effectAllowed = "move";
                      }}
                      onMoveStage={(next) => commitStageChange(lead.id, next)}
                    />
                  ))}
                  {colLeads.length === 0 && (
                    <div className="flex h-28 items-center justify-center rounded-[12px] border border-dashed border-border-strong/80 text-xs text-muted">
                      Drop lead here
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Lost Reason Modal */}
      <AnimatePresence>
        {lostModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
            onClick={() => setLostModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="lost-modal-title"
              className="w-full max-w-md rounded-[20px] border border-border bg-surface p-6 shadow-[var(--shadow-warm-lg)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3
                    id="lost-modal-title"
                    className="font-display text-lg font-extrabold text-ink"
                  >
                    Mark {lostModal.leadName} as Lost
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">
                    Capture a reason so marketing can optimize ad quality.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLostModal(null)}
                  aria-label="Close modal"
                  className="rounded-lg p-1.5 text-muted hover:bg-surface-tint cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4">
                <label className="text-xs font-semibold text-ink-soft">
                  Lost reason
                </label>
                <Select
                  value={lostReason}
                  onChange={(e) => setLostReason(e.target.value)}
                  className="mt-1.5"
                >
                  {LOST_REASONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="mt-6 flex justify-end gap-2">
                <Button variant="secondary" size="sm" onClick={() => setLostModal(null)}>
                  Cancel
                </Button>
                <Button variant="danger" size="sm" onClick={confirmLost}>
                  Confirm Lost
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
