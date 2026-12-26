import { type ActivityItem } from "@/lib/types";
import { TimelineItem } from "@/components/molecules/TimelineItem";

export function ActivityTimeline({ items }: { items: ActivityItem[] }) {
  return (
    <div className="rounded-[18px] border border-border bg-surface p-5 shadow-[var(--shadow-warm-sm)]">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-sm font-bold text-ink">
          Activity Timeline
        </h3>
        <span className="rounded-full bg-surface-tint px-2 py-0.5 font-mono text-[10px] font-semibold text-primary-deep tabular">
          {items.length}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="text-xs text-muted">No recorded events yet.</p>
      ) : (
        <div>
          {items.map((item, idx) => (
            <TimelineItem
              key={item.id}
              item={item}
              isLast={idx === items.length - 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
