"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Edit3, Play, X, Zap } from "lucide-react";
import { useDemoStore } from "@/lib/store";
import { type AutomationRule } from "@/lib/types";
import { Toggle } from "@/components/atoms/Toggle";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import { formatRelativeTime } from "@/lib/utils";

export function AutomationList() {
  const automations = useDemoStore((s) => s.automations);
  const toggleAutomation = useDemoStore((s) => s.toggleAutomation);
  const updateAutomationTemplate = useDemoStore((s) => s.updateAutomationTemplate);
  const testAutomation = useDemoStore((s) => s.testAutomation);

  const [editing, setEditing] = useState<AutomationRule | null>(null);
  const [templateDraft, setTemplateDraft] = useState("");

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEditing(null);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  const openEditor = (rule: AutomationRule) => {
    setEditing(rule);
    setTemplateDraft(rule.template);
  };

  const saveTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    updateAutomationTemplate(editing.id, templateDraft);
    setEditing(null);
  };

  return (
    <div className="space-y-4">
      {automations.map((rule) => (
        <div
          key={rule.id}
          className="rounded-[18px] border border-border bg-surface p-5 shadow-[var(--shadow-warm-sm)] transition-all hover:border-primary/30 hover:shadow-[var(--shadow-warm-md)]"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3.5 min-w-0">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-surface-tint text-primary border border-primary/20">
                <Zap className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-extrabold text-ink">
                    {rule.name}
                  </h3>
                  <Badge tone={rule.enabled ? "teal" : "muted"} dot>
                    {rule.enabled ? "Active" : "Paused"}
                  </Badge>
                  <Badge tone="orange">{rule.channel}</Badge>
                </div>
                <p className="mt-1.5 text-xs text-ink-soft">
                  <strong className="font-semibold text-ink">When:</strong>{" "}
                  {rule.trigger}{" "}
                  <span className="text-primary mx-1">→</span>
                  <strong className="font-semibold text-ink">Then:</strong>{" "}
                  {rule.action}
                </p>
                <div className="mt-3 rounded-[10px] border border-border bg-surface-elevated p-3 text-xs text-muted italic">
                  &ldquo;{rule.template}&rdquo;
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3 self-end sm:self-start">
              <Toggle
                checked={rule.enabled}
                onChange={() => toggleAutomation(rule.id)}
                label={`Toggle ${rule.name}`}
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3.5 text-xs">
            <div className="flex flex-wrap items-center gap-4 text-muted tabular">
              <span>
                Runs:{" "}
                <strong className="font-display text-ink">{rule.runsCount}</strong>
              </span>
              <span>
                Speed:{" "}
                <strong className="font-medium text-teal">{rule.delayLabel}</strong>
              </span>
              <span>Last run: {formatRelativeTime(rule.lastRunAt)}</span>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => openEditor(rule)}>
                <Edit3 className="h-3.5 w-3.5" />
                Edit Template
              </Button>
              <Button
                variant="teal"
                size="sm"
                onClick={() => testAutomation(rule.id)}
              >
                <Play className="h-3.5 w-3.5" />
                Test Rule
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Edit Template Modal */}
      <AnimatePresence>
        {editing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
            onClick={() => setEditing(null)}
          >
            <motion.form
              onSubmit={saveTemplate}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="w-full max-w-lg rounded-[20px] border border-border bg-surface p-6 shadow-[var(--shadow-warm-lg)] space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-ink">
                    Edit Template
                  </h3>
                  <p className="text-xs text-muted">{editing.name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  aria-label="Close modal"
                  className="rounded-lg p-1.5 text-muted hover:bg-surface-tint cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5 text-[11px] font-mono text-primary-deep">
                {["{{name}}", "{{interest}}", "{{city}}", "{{rep}}", "{{budget}}"].map(
                  (tok) => (
                    <button
                      key={tok}
                      type="button"
                      onClick={() => setTemplateDraft((d) => `${d} ${tok}`)}
                      className="rounded-md border border-primary/25 bg-surface-tint px-2 py-0.5 hover:bg-peach/45 cursor-pointer"
                    >
                      {tok}
                    </button>
                  )
                )}
              </div>

              <textarea
                rows={5}
                value={templateDraft}
                onChange={(e) => setTemplateDraft(e.target.value)}
                className="w-full rounded-[12px] border border-border-strong bg-surface-elevated p-3 text-sm text-ink focus:border-primary focus:outline-none focus:ring-3 focus:ring-primary/15"
              />

              <div className="flex justify-end gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  Save Template
                </Button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
