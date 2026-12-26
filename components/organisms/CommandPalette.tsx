"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CornerDownLeft,
  KanbanSquare,
  LayoutDashboard,
  Megaphone,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Shuffle,
  Users,
  Workflow,
} from "lucide-react";
import { useDemoStore } from "@/lib/store";
import { generateRandomLeadDraft } from "@/lib/leads";
import { cn, formatINRCompact } from "@/lib/utils";

interface CommandItem {
  id: string;
  group: "Actions" | "Navigate" | "Leads";
  title: string;
  subtitle?: string;
  rightText?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const leads = useDemoStore((s) => s.leads);
  const captureLead = useDemoStore((s) => s.captureLead);
  const resetDemoData = useDemoStore((s) => s.resetDemoData);
  const pushToast = useDemoStore((s) => s.pushToast);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKey);
    window.addEventListener("sd-open-cmd", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("sd-open-cmd", onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const actions: CommandItem[] = [
      {
        id: "act-simulate",
        group: "Actions",
        title: "Simulate random incoming lead",
        subtitle: "Instant AI score, rep routing & WhatsApp reply",
        icon: <Shuffle className="h-4 w-4 text-primary" />,
        run: () => {
          const res = captureLead(generateRandomLeadDraft());
          pushToast({
            title: `Captured ${res.lead.name} (${res.lead.score}/100)`,
            description: `Assigned to ${res.rep.name}`,
            variant: "success",
            actionLabel: "Open",
            onAction: () => router.push(`/leads/${res.lead.id}`),
          });
        },
      },
      {
        id: "act-new-lead",
        group: "Actions",
        title: "Open Live Capture Simulator",
        subtitle: "Custom form & animated sequence",
        icon: <Plus className="h-4 w-4 text-ink-soft" />,
        run: () => router.push("/capture"),
      },
      {
        id: "act-reset",
        group: "Actions",
        title: "Reset demo data to defaults",
        subtitle: "Restore 14 seeded Indian leads",
        icon: <RotateCcw className="h-4 w-4 text-danger" />,
        run: () => resetDemoData(),
      },
    ];

    const nav: CommandItem[] = [
      { id: "nav-dash", group: "Navigate", title: "Dashboard", subtitle: "Revenue cockpit & KPIs", icon: <LayoutDashboard className="h-4 w-4" />, run: () => router.push("/dashboard") },
      { id: "nav-leads", group: "Navigate", title: "Leads Inbox", subtitle: "Search, filter, CSV export", icon: <Users className="h-4 w-4" />, run: () => router.push("/leads") },
      { id: "nav-pipe", group: "Navigate", title: "Sales Pipeline", subtitle: "7-stage Kanban board", icon: <KanbanSquare className="h-4 w-4" />, run: () => router.push("/pipeline") },
      { id: "nav-camp", group: "Navigate", title: "Campaigns", subtitle: "Spend, CPL & ROAS", icon: <Megaphone className="h-4 w-4" />, run: () => router.push("/campaigns") },
      { id: "nav-auto", group: "Navigate", title: "Automations", subtitle: "WhatsApp rules & templates", icon: <Workflow className="h-4 w-4" />, run: () => router.push("/automations") },
      { id: "nav-set", group: "Navigate", title: "Settings", subtitle: "Scoring weights & routing", icon: <Settings className="h-4 w-4" />, run: () => router.push("/settings") },
    ];

    const leadItems: CommandItem[] = leads.slice(0, 12).map((l) => ({
      id: `lead-${l.id}`,
      group: "Leads",
      title: l.name,
      subtitle: `${l.interest} · ${l.city} · ${l.stage}`,
      rightText: `${l.score} · ${formatINRCompact(l.dealValue)}`,
      icon: <ArrowRight className="h-3.5 w-3.5 text-muted" />,
      run: () => router.push(`/leads/${l.id}`),
    }));

    const q = query.trim().toLowerCase();
    const all = [...actions, ...nav, ...leadItems];
    if (!q) return all;
    return all.filter((it) =>
      `${it.title} ${it.subtitle ?? ""} ${it.group}`.toLowerCase().includes(q)
    );
  }, [leads, query, captureLead, resetDemoData, pushToast, router]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (items.length ? (i + 1) % items.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) =>
        items.length ? (i - 1 + items.length) % items.length : 0
      );
    } else if (e.key === "Enter" && items[activeIdx]) {
      e.preventDefault();
      items[activeIdx].run();
      setOpen(false);
    }
  };

  const groups: CommandItem["group"][] = ["Actions", "Navigate", "Leads"];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-[110] flex items-start justify-center bg-ink/35 px-4 pt-[12vh] backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-[580px] overflow-hidden rounded-[14px] border border-border-strong bg-surface shadow-[var(--shadow-warm-lg)]"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
              <Search className="h-4 w-4 text-muted shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search leads, pages, or run an action…"
                className="flex-1 bg-transparent text-[14px] text-ink placeholder:text-muted focus:outline-none"
              />
              <kbd className="rounded-[5px] border border-border-strong bg-surface-tint px-1.5 py-0.5 font-mono text-[10px] text-muted">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[380px] overflow-y-auto p-2">
              {items.length === 0 ? (
                <p className="py-10 text-center text-sm text-muted">
                  No matches for &ldquo;{query}&rdquo;
                </p>
              ) : (
                groups.map((grp) => {
                  const groupItems = items.filter((x) => x.group === grp);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={grp} className="mb-2 last:mb-0">
                      <p className="px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                        {grp}
                      </p>
                      {groupItems.map((it) => {
                        const globalIdx = items.findIndex((x) => x.id === it.id);
                        const isActive = globalIdx === activeIdx;
                        return (
                          <button
                            key={it.id}
                            type="button"
                            onMouseEnter={() => setActiveIdx(globalIdx)}
                            onClick={() => {
                              it.run();
                              setOpen(false);
                            }}
                            className={cn(
                              "flex w-full items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-left transition-colors cursor-pointer",
                              isActive ? "bg-surface-tint" : "bg-transparent"
                            )}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-border bg-surface text-ink-soft">
                                {it.icon}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-[13px] font-semibold text-ink">
                                  {it.title}
                                </p>
                                {it.subtitle && (
                                  <p className="truncate text-[11px] text-muted">
                                    {it.subtitle}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {it.rightText && (
                                <span className="font-mono text-[11px] tabular text-muted">
                                  {it.rightText}
                                </span>
                              )}
                              {isActive && (
                                <CornerDownLeft className="h-3.5 w-3.5 text-muted" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border bg-surface-elevated px-4 py-2 font-mono text-[10px] text-muted">
              <span>↑↓ navigate · ↵ select</span>
              <span>Cmd / Ctrl + K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
