import {
  Globe,
  Megaphone,
  MessageCircle,
  Search,
  Store,
  Users,
} from "lucide-react";
import { type LeadSource } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SourceBadge({
  source,
  className,
}: {
  source: LeadSource;
  className?: string;
}) {
  const map: Record<
    LeadSource,
    { icon: React.ReactNode; style: string }
  > = {
    WhatsApp: {
      icon: <MessageCircle className="h-3 w-3" />,
      style: "bg-whatsapp text-teal border-teal/20",
    },
    "Website Form": {
      icon: <Globe className="h-3 w-3" />,
      style: "bg-surface-tint text-primary-deep border-primary/20",
    },
    "Meta Ads": {
      icon: <Megaphone className="h-3 w-3" />,
      style: "bg-amber-soft text-warning border-warning/25",
    },
    "Google Ads": {
      icon: <Search className="h-3 w-3" />,
      style: "bg-surface-sand text-ink-soft border-border-strong",
    },
    "Walk-in": {
      icon: <Store className="h-3 w-3" />,
      style: "bg-peach/45 text-primary-deep border-primary/20",
    },
    Referral: {
      icon: <Users className="h-3 w-3" />,
      style: "bg-teal-soft text-teal border-teal/25",
    },
  };

  const cfg = map[source];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
        cfg.style,
        className
      )}
    >
      {cfg.icon}
      {source}
    </span>
  );
}
