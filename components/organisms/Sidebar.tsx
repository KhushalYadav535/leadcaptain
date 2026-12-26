"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  KanbanSquare,
  Sparkles,
  Megaphone,
  Workflow,
  Settings,
  ArrowLeft,
  Flame,
  X,
} from "lucide-react";
import { useDemoStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { LiveRadarDot } from "@/components/effects/RiveStateBadges";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/capture", label: "Live Capture", icon: Sparkles, highlight: true },
  { href: "/leads", label: "Leads Inbox", icon: Users },
  { href: "/pipeline", label: "Pipeline", icon: KanbanSquare },
  { href: "/campaigns", label: "Campaigns", icon: Megaphone },
  { href: "/automations", label: "Automations", icon: Workflow },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({
  mobileOpen,
  onCloseMobile,
}: {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const pathname = usePathname();
  const leads = useDemoStore((s) => s.leads);
  const companyName = useDemoStore((s) => s.settings.companyName);
  const hotCount = leads.filter(
    (l) => l.band === "Hot" && l.stage !== "Won" && l.stage !== "Lost"
  ).length;
  const newCount = leads.filter((l) => l.stage === "New").length;

  const content = (
    <div className="flex h-full flex-col bg-surface border-r border-border">
      {/* Brand header */}
      <div className="flex h-16 items-center justify-between border-b border-border px-5">
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          onClick={onCloseMobile}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-ink font-display text-[11px] font-bold tracking-tight text-canvas transition-colors group-hover:bg-primary">
            SD
          </span>
          <div className="min-w-0">
            <p className="font-display text-[13.5px] font-semibold tracking-[-0.02em] text-ink leading-none">
              Sentient Digital
            </p>
            <p className="mt-1 truncate text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
              Growth Suite
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation"
          className="rounded-lg p-1.5 text-muted hover:bg-surface-tint hover:text-ink lg:hidden cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Live Demo pulse card */}
      <div className="mx-3 mt-4 rounded-[12px] border border-primary/20 bg-surface-tint/75 p-3">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-ink">
          <LiveRadarDot tone="teal" />
          <span>Interactive Demo</span>
        </div>
        <p className="mt-1 text-[11px] text-muted truncate">{companyName}</p>
        <div className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-danger">
          <Flame className="h-3.5 w-3.5 fill-danger/20" />
          <span className="tabular">{hotCount} active hot leads</span>
        </div>
      </div>

      {/* Nav links */}
      <nav className="mt-4 flex-1 space-y-1 overflow-y-auto px-3" aria-label="Primary">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMobile}
              className={cn(
                "relative flex items-center justify-between rounded-[11px] px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "text-white"
                  : item.highlight
                  ? "text-primary-deep hover:bg-surface-tint"
                  : "text-ink-soft hover:bg-surface-tint hover:text-ink"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="sidebar-active-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-[8px] bg-ink"
                />
              )}
              <span className="relative z-10 flex items-center gap-2.5">
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </span>
              {item.href === "/leads" && newCount > 0 && (
                <span
                  className={cn(
                    "relative z-10 rounded-full px-2 py-0.5 text-[10px] font-bold tabular",
                    isActive
                      ? "bg-white/25 text-white"
                      : "bg-surface-tint text-primary-deep"
                  )}
                >
                  {newCount}
                </span>
              )}
              {item.highlight && !isActive && (
                <span className="relative z-10 rounded-full bg-primary/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary-deep">
                  Try
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Back to landing */}
      <div className="border-t border-border p-3">
        <Link
          href="/"
          onClick={onCloseMobile}
          className="flex items-center gap-2 rounded-[10px] px-3 py-2 text-xs font-medium text-muted transition-colors hover:bg-surface-tint hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Showcase Landing
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop rail */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {content}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/35 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative h-full w-72 max-w-[85vw] shadow-[var(--shadow-warm-lg)]">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
