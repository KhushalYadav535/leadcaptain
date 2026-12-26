import { cn } from "@/lib/utils";

export function Divider({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  if (!label) {
    return <hr className={cn("border-0 border-t border-border", className)} />;
  }
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="h-px flex-1 bg-border" />
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        {label}
      </span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
