"use client";

import { useState } from "react";
import { CalendarClock, Check, Edit3, Mail, MapPin, Phone, Plus } from "lucide-react";
import { useDemoStore } from "@/lib/store";
import { type Lead } from "@/lib/types";
import { ScoreRing } from "@/components/atoms/ScoreRing";
import { SourceBadge } from "@/components/molecules/SourceBadge";
import { Avatar } from "@/components/atoms/Avatar";
import { Select } from "@/components/atoms/Select";
import { Input } from "@/components/atoms/Input";
import { Button } from "@/components/atoms/Button";
import { Divider } from "@/components/atoms/Divider";
import { formatDateLabel, formatINR } from "@/lib/utils";

export function LeadProfile({ lead }: { lead: Lead }) {
  const reps = useDemoStore((s) => s.reps);
  const assignLead = useDemoStore((s) => s.assignLead);
  const updateDealValue = useDemoStore((s) => s.updateDealValue);
  const scheduleFollowUp = useDemoStore((s) => s.scheduleFollowUp);
  const addNote = useDemoStore((s) => s.addNote);

  const [editingValue, setEditingValue] = useState(false);
  const [valueInput, setValueInput] = useState(String(lead.dealValue));
  const [followUpInput, setFollowUpInput] = useState(
    lead.nextFollowUpAt
      ? new Date(lead.nextFollowUpAt).toISOString().slice(0, 16)
      : new Date(Date.now() + 24 * 3_600_000).toISOString().slice(0, 16)
  );
  const [noteInput, setNoteInput] = useState("");

  const assignedRep = reps.find((r) => r.id === lead.assignedRepId);

  const saveValue = () => {
    const parsed = Number(valueInput.replace(/\D/g, ""));
    if (parsed > 0) updateDealValue(lead.id, parsed);
    setEditingValue(false);
  };

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!followUpInput) return;
    scheduleFollowUp(lead.id, new Date(followUpInput).toISOString());
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    addNote(lead.id, noteInput);
    setNoteInput("");
  };

  return (
    <div className="space-y-5">
      {/* Main identity & score card */}
      <div className="rounded-[18px] border border-border bg-surface p-5 shadow-[var(--shadow-warm-sm)]">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {lead.id}
            </span>
            <h2 className="mt-0.5 font-display text-xl font-extrabold text-ink">
              {lead.name}
            </h2>
            <p className="mt-0.5 text-sm text-ink-soft">{lead.interest}</p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <SourceBadge source={lead.source} />
            </div>
          </div>
          <ScoreRing score={lead.score} size={78} strokeWidth={6} showLabel />
        </div>

        <div className="mt-4 space-y-2 text-xs text-ink-soft">
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 text-muted" />
            <span className="tabular font-medium">{lead.phoneMasked}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 text-muted" />
            <span className="truncate">{lead.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-muted" />
            <span>{lead.city}</span>
          </div>
        </div>

        <Divider label="AI Score Breakdown" className="my-4" />

        <ul className="space-y-2">
          {lead.scoreReasons.map((r, i) => (
            <li
              key={i}
              className="flex items-center justify-between rounded-[10px] bg-surface-elevated border border-border/70 px-3 py-2 text-xs"
            >
              <span className="text-ink-soft">{r.label}</span>
              <span className="font-display font-bold tabular text-primary-deep ml-2 shrink-0">
                +{r.points}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Deal value & assignment */}
      <div className="rounded-[18px] border border-border bg-surface p-5 shadow-[var(--shadow-warm-sm)] space-y-4">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Deal Value
          </span>
          {editingValue ? (
            <div className="mt-1.5 flex items-center gap-2">
              <Input
                type="number"
                value={valueInput}
                onChange={(e) => setValueInput(e.target.value)}
                className="h-9 tabular"
              />
              <Button size="sm" onClick={saveValue} aria-label="Save deal value">
                <Check className="h-3.5 w-3.5" />
              </Button>
            </div>
          ) : (
            <div className="mt-1 flex items-center justify-between">
              <span className="font-display text-2xl font-extrabold tabular text-ink">
                {formatINR(lead.dealValue)}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setValueInput(String(lead.dealValue));
                  setEditingValue(true);
                }}
              >
                <Edit3 className="h-3.5 w-3.5" />
                Edit
              </Button>
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor="rep-assign-select"
            className="text-[11px] font-semibold uppercase tracking-wider text-muted"
          >
            Assigned Sales Rep
          </label>
          <div className="mt-1.5 flex items-center gap-2.5">
            {assignedRep && (
              <Avatar
                name={assignedRep.name}
                initials={assignedRep.initials}
                tone={assignedRep.accentTone}
              />
            )}
            <Select
              id="rep-assign-select"
              value={lead.assignedRepId}
              onChange={(e) => assignLead(lead.id, e.target.value)}
              className="flex-1"
            >
              {reps.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} ({r.baseConversionRate}% win)
                </option>
              ))}
            </Select>
          </div>
        </div>

        <Divider />

        <form onSubmit={handleSchedule} className="space-y-2">
          <label
            htmlFor="followup-dt"
            className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted"
          >
            <CalendarClock className="h-3.5 w-3.5 text-primary" />
            Next Follow-Up
          </label>
          {lead.nextFollowUpAt && (
            <p className="text-xs font-medium text-teal">
              Scheduled: {formatDateLabel(lead.nextFollowUpAt)}
            </p>
          )}
          <div className="flex gap-2">
            <Input
              id="followup-dt"
              type="datetime-local"
              value={followUpInput}
              onChange={(e) => setFollowUpInput(e.target.value)}
              className="h-9 text-xs"
            />
            <Button type="submit" variant="secondary" size="sm">
              Set
            </Button>
          </div>
        </form>
      </div>

      {/* Internal notes */}
      <div className="rounded-[18px] border border-border bg-surface p-5 shadow-[var(--shadow-warm-sm)]">
        <h3 className="font-display text-sm font-bold text-ink">Internal Notes</h3>
        <form onSubmit={handleAddNote} className="mt-3 flex gap-2">
          <Input
            placeholder="Add designer or call note…"
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            className="h-9"
          />
          <Button type="submit" size="sm">
            <Plus className="h-3.5 w-3.5" />
            Add
          </Button>
        </form>
        <div className="mt-3 space-y-2">
          {lead.notes.length === 0 ? (
            <p className="text-xs text-muted">No internal notes yet.</p>
          ) : (
            lead.notes.map((n) => (
              <div
                key={n.id}
                className="rounded-[10px] border border-border bg-surface-elevated p-3 text-xs"
              >
                <p className="text-ink-soft leading-relaxed">{n.text}</p>
                <p className="mt-1 text-[10px] text-muted">
                  {n.author} · {formatDateLabel(n.createdAt)}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
