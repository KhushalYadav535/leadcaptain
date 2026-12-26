import {
  ArrowRightLeft,
  CalendarClock,
  MessageCircle,
  Sparkles,
  StickyNote,
  UserCheck,
  Zap,
} from "lucide-react";
import { type ActivityItem } from "@/lib/types";
import { formatRelativeTime, cn } from "@/lib/utils";

export function TimelineItem({
  item,
  isLast = false,
}: {
  item: ActivityItem;
  isLast?: boolean;
}) {
  const cfg: Record<
    ActivityItem["type"],
    { icon: React.ReactNode; tone: string }
  > = {
    captured: { icon: <Zap className="h-3.5 w-3.5" />, tone: "bg-amber-soft text-warning" },
    scored: { icon: <Sparkles className="h-3.5 w-3.5" />, tone: "bg-surface-tint text-primary" },
    assigned: { icon: <UserCheck className="h-3.5 w-3.5" />, tone: "bg-surface-sand text-ink" },
    whatsapp: { icon: <MessageCircle className="h-3.5 w-3.5" />, tone: "bg-teal-soft text-teal" },
    stage: { icon: <ArrowRightLeft className="h-3.5 w-3.5" />, tone: "bg-peach/60 text-primary-deep" },
    note: { icon: <StickyNote className="h-3.5 w-3.5" />, tone: "bg-cold-soft text-ink-soft" },
    followup: { icon: <CalendarClock className="h-3.5 w-3.5" />, tone: "bg-amber-soft text-warning" },
    automation: { icon: <Zap className="h-3.5 w-3.5" />, tone: "bg-teal-soft text-teal" },
  };

  const visual = cfg[item.type];

  return (
    <div className="relative flex gap-3 pb-4 last:pb-0">
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-4 top-8 bottom-0 w-px bg-border-strong"
        />
      )}
      <span
        className={cn(
          "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-surface shadow-[var(--shadow-warm-sm)]",
          visual.tone
        )}
      >
        {visual.icon}
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        <div className="flex items-start justify-between gap-2">
          <p className="text-[13px] font-semibold text-ink">{item.title}</p>
          <span className="shrink-0 text-[11px] text-muted tabular">
            {formatRelativeTime(item.timestamp)}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted">{item.detail}</p>
        <span className="mt-1 inline-block text-[10px] font-medium uppercase tracking-wider text-muted/80">
          {item.actor}
        </span>
      </div>
    </div>
  );
}
