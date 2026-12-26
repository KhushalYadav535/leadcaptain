import { cn, getInitials } from "@/lib/utils";

export interface AvatarProps {
  name: string;
  initials?: string;
  tone?: "orange" | "teal" | "amber" | "clay" | "ink";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Avatar({
  name,
  initials,
  tone = "orange",
  size = "md",
  className,
}: AvatarProps) {
  const tones = {
    orange: "bg-gradient-to-br from-primary to-amber text-white",
    teal: "bg-gradient-to-br from-teal to-teal-bright text-white",
    amber: "bg-amber-soft text-warning border border-warning/30",
    clay: "bg-peach text-primary-deep border border-primary/25",
    ink: "bg-ink text-canvas",
  };

  const sizes = {
    sm: "h-7 w-7 text-[11px]",
    md: "h-9 w-9 text-xs",
    lg: "h-12 w-12 text-sm",
  };

  return (
    <span
      title={name}
      aria-label={name}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-display font-bold tracking-tight select-none",
        tones[tone],
        sizes[size],
        className
      )}
    >
      {initials ?? getInitials(name)}
    </span>
  );
}
