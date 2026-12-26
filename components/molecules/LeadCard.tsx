"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { LEAD_STAGES, type Lead, type LeadStage, type SalesRep } from "@/lib/types";
import { Avatar } from "@/components/atoms/Avatar";
import { ScoreBadge } from "./ScoreBadge";
import { SourceBadge } from "./SourceBadge";
import { cn, formatINRCompact, formatRelativeTime } from "@/lib/utils";

export function LeadCard({
  lead,
  rep,
  draggable = false,
  onDragStart,
  onMoveStage,
  isDragging = false,
}: {
  lead: Lead;
  rep?: SalesRep;
  draggable?: boolean;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>) => void;
  onMoveStage?: (stage: LeadStage) => void;
  isDragging?: boolean;
}) {
  return (
    <div
      draggable={draggable}
      onDragStart={onDragStart}
      className={cn(
        "group relative rounded-[10px] border bg-surface p-3.5 shadow-[var(--shadow-warm-sm)] transition-colors hover:border-border-strong",
        draggable && "cursor-grab active:cursor-grabbing",
        lead.band === "Hot"
          ? "border-danger/30"
          : "border-border",
        isDragging && "opacity-45"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <Link
          href={`/leads/${lead.id}`}
          className="font-display text-[13.5px] font-bold text-ink hover:text-primary transition-colors line-clamp-1"
        >
          {lead.name}
        </Link>
        <ScoreBadge score={lead.score} band={lead.band} compact />
      </div>

      <p className="mt-1 text-xs text-muted line-clamp-1">{lead.interest}</p>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <SourceBadge source={lead.source} />
        <span className="inline-flex items-center gap-0.5 text-[11px] text-muted">
          <MapPin className="h-3 w-3" />
          {lead.city}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-border/70 pt-2.5">
        <span className="font-display text-sm font-extrabold tabular text-ink">
          {formatINRCompact(lead.dealValue)}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-muted tabular">
            {formatRelativeTime(lead.lastActivityAt)}
          </span>
          {rep && (
            <Avatar
              name={rep.name}
              initials={rep.initials}
              tone={rep.accentTone}
              size="sm"
            />
          )}
        </div>
      </div>

      {/* Accessible click-to-move menu for mobile/keyboard */}
      {onMoveStage && (
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <label className="sr-only" htmlFor={`move-${lead.id}`}>
            Move {lead.name} to stage
          </label>
          <select
            id={`move-${lead.id}`}
            value={lead.stage}
            onChange={(e) => onMoveStage(e.target.value as LeadStage)}
            className="h-7 flex-1 rounded-[8px] border border-border-strong bg-surface-elevated px-2 text-[11px] font-medium text-ink-soft hover:border-primary/40 cursor-pointer"
          >
            {LEAD_STAGES.map((s) => (
              <option key={s} value={s}>
                Move → {s}
              </option>
            ))}
          </select>
          <Link
            href={`/leads/${lead.id}`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] bg-surface-tint text-primary hover:bg-primary hover:text-white transition-colors"
            aria-label={`Inspect ${lead.name}`}
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
