"use client";

import Link from "next/link";
import { ArrowUpRight, PanelRightOpen } from "lucide-react";
import { type Lead, type LeadStage, type SalesRep } from "@/lib/types";
import { Avatar } from "@/components/atoms/Avatar";
import { Badge } from "@/components/atoms/Badge";
import { ScoreBadge } from "./ScoreBadge";
import { SourceBadge } from "./SourceBadge";
import { cn, formatINR, formatRelativeTime } from "@/lib/utils";

export function LeadRow({
  lead,
  rep,
  selected,
  compact = false,
  onToggleSelect,
  onMoveStage,
  onQuickPeek,
}: {
  lead: Lead;
  rep?: SalesRep;
  selected?: boolean;
  compact?: boolean;
  onToggleSelect?: () => void;
  onMoveStage?: (stage: LeadStage) => void;
  onQuickPeek?: () => void;
}) {
  const padY = compact ? "py-2" : "py-3.5";
  return (
    <tr className="group border-b border-border/80 last:border-0 transition-colors hover:bg-surface-tint/60">
      {onToggleSelect && (
        <td className={cn(padY, "pl-4 pr-2")}>
          <input
            type="checkbox"
            checked={Boolean(selected)}
            onChange={onToggleSelect}
            aria-label={`Select ${lead.name}`}
            className="h-4 w-4 rounded border-border-strong accent-primary cursor-pointer"
          />
        </td>
      )}
      <td className={cn(padY, "px-3")}>
        <button
          type="button"
          onClick={onQuickPeek}
          className="flex flex-col text-left hover:text-primary transition-colors cursor-pointer"
        >
          <span className="font-semibold text-[13.5px] text-ink group-hover:text-primary">
            {lead.name}
          </span>
          {!compact && (
            <span className="text-[11px] text-muted tabular">
              {lead.phoneMasked} · {lead.city}
            </span>
          )}
        </button>
      </td>
      <td className={cn(padY, "px-3 hidden md:table-cell")}>
        <SourceBadge source={lead.source} />
      </td>
      <td className={cn(padY, "px-3 hidden lg:table-cell")}>
        <span className="text-xs font-medium text-ink-soft">{lead.interest}</span>
      </td>
      <td className={cn(padY, "px-3")}>
        <ScoreBadge score={lead.score} band={lead.band} compact={compact} />
      </td>
      <td className={cn(padY, "px-3 font-display text-xs font-semibold tabular text-ink")}>
        {formatINR(lead.dealValue)}
      </td>
      <td className={cn(padY, "px-3")}>
        <Badge
          tone={
            lead.stage === "Won"
              ? "teal"
              : lead.stage === "Lost"
              ? "muted"
              : lead.stage === "Negotiation"
              ? "warning"
              : "orange"
          }
          dot
        >
          {lead.stage}
        </Badge>
      </td>
      <td className={cn(padY, "px-3 hidden xl:table-cell")}>
        {rep ? (
          <div className="flex items-center gap-2">
            <Avatar
              name={rep.name}
              initials={rep.initials}
              tone={rep.accentTone}
              size="sm"
            />
            <span className="text-xs text-ink-soft">{rep.name.split(" ")[0]}</span>
          </div>
        ) : (
          <span className="text-xs text-muted">—</span>
        )}
      </td>
      <td className={cn(padY, "px-3 text-[11px] text-muted tabular hidden sm:table-cell")}>
        {formatRelativeTime(lead.lastActivityAt)}
      </td>
      <td className={cn(padY, "pl-2 pr-4 text-right")}>
        <div className="inline-flex items-center gap-1.5">
          {onQuickPeek && (
            <button
              type="button"
              onClick={onQuickPeek}
              aria-label={`Quick peek ${lead.name}`}
              title="Quick peek"
              className="hidden sm:inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-border bg-surface text-muted hover:border-ink/30 hover:text-ink transition-colors cursor-pointer"
            >
              <PanelRightOpen className="h-3.5 w-3.5" />
            </button>
          )}
          {onMoveStage && lead.stage !== "Won" && lead.stage !== "Lost" && (
            <button
              type="button"
              onClick={() => onMoveStage("Won")}
              className="hidden md:inline-flex rounded-[6px] border border-teal/25 bg-teal-soft/70 px-2 py-1 text-[11px] font-semibold text-teal hover:bg-teal hover:text-white transition-colors cursor-pointer"
            >
              Win
            </button>
          )}
          <Link
            href={`/leads/${lead.id}`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-border bg-surface text-ink-soft hover:border-primary/40 hover:text-primary transition-colors"
            aria-label={`Open ${lead.name}`}
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </td>
    </tr>
  );
}
