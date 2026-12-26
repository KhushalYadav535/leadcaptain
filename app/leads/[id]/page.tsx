"use client";

import { use } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { ArrowLeft, Check } from "lucide-react";
import { useDemoStore } from "@/lib/store";
import { LEAD_STAGES, type LeadStage } from "@/lib/types";
import { TOKENS } from "@/lib/tokens";
import { AppShell } from "@/components/templates/AppShell";
import { DetailLayout } from "@/components/templates/DetailLayout";
import { LeadProfile } from "@/components/organisms/LeadProfile";
import { ConversationPanel } from "@/components/organisms/ConversationPanel";
import { ActivityTimeline } from "@/components/organisms/ActivityTimeline";
import { EmptyState } from "@/components/molecules/EmptyState";
import { Button } from "@/components/atoms/Button";
import { cn } from "@/lib/utils";

export default function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const lead = useDemoStore((s) => s.leads.find((l) => l.id === id));
  const moveLeadStage = useDemoStore((s) => s.moveLeadStage);

  if (!lead) {
    return (
      <AppShell>
        <EmptyState
          title="Lead not found"
          description="This lead ID doesn't exist in your current local workspace."
          action={
            <Link href="/leads">
              <Button variant="secondary" size="sm">
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Leads Inbox
              </Button>
            </Link>
          }
        />
      </AppShell>
    );
  }

  const currentStageIdx = LEAD_STAGES.indexOf(lead.stage);

  const onStageClick = (stage: LeadStage) => {
    moveLeadStage(lead.id, stage);
    if (stage === "Won") {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (!reduced) {
        confetti({
          particleCount: 60,
          spread: 65,
          origin: { y: 0.55 },
          colors: [...TOKENS.confetti],
        });
      }
    }
  };

  return (
    <AppShell>
      {/* Back breadcrumb & header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/leads"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Leads Inbox
        </Link>
        <Link href="/pipeline">
          <Button variant="secondary" size="sm">
            Open Kanban Pipeline
          </Button>
        </Link>
      </div>

      {/* Clickable stage stepper */}
      <div className="mb-6 overflow-x-auto rounded-[16px] border border-border bg-surface p-3 shadow-[var(--shadow-warm-sm)]">
        <div className="flex items-center gap-1.5 min-w-max">
          {LEAD_STAGES.map((stage, idx) => {
            const isCurrent = stage === lead.stage;
            const isPast = lead.stage !== "Lost" && idx < currentStageIdx && stage !== "Lost";
            return (
              <button
                key={stage}
                type="button"
                onClick={() => onStageClick(stage)}
                className={cn(
                  "flex items-center gap-1.5 rounded-[10px] px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap",
                  isCurrent && stage === "Won" && "bg-teal text-white shadow-[var(--shadow-glow-teal)]",
                  isCurrent && stage === "Lost" && "bg-ink text-canvas",
                  isCurrent &&
                    stage !== "Won" &&
                    stage !== "Lost" &&
                    "bg-accent-gradient text-white shadow-[var(--shadow-glow-orange)]",
                  !isCurrent && isPast && "bg-surface-tint text-primary-deep",
                  !isCurrent && !isPast && "bg-surface-elevated text-muted hover:bg-surface-tint hover:text-ink"
                )}
              >
                {isPast && <Check className="h-3.5 w-3.5" />}
                {stage}
              </button>
            );
          })}
        </div>
      </div>

      <DetailLayout
        left={<LeadProfile lead={lead} />}
        center={<ConversationPanel lead={lead} />}
        right={<ActivityTimeline items={lead.activities} />}
      />
    </AppShell>
  );
}
