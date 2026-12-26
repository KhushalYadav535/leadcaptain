"use client";

import { useState } from "react";
import { MessageCircle, Send, Sparkles } from "lucide-react";
import { useDemoStore } from "@/lib/store";
import { type Lead } from "@/lib/types";
import { generateAiSuggestedReply } from "@/lib/leads";
import { MessageBubble } from "@/components/molecules/MessageBubble";
import { Button } from "@/components/atoms/Button";
import { LiveRadarDot } from "@/components/effects/RiveStateBadges";

export function ConversationPanel({ lead }: { lead: Lead }) {
  const reps = useDemoStore((s) => s.reps);
  const addMessage = useDemoStore((s) => s.addMessage);
  const pushToast = useDemoStore((s) => s.pushToast);

  const [draft, setDraft] = useState("");
  const repName =
    reps.find((r) => r.id === lead.assignedRepId)?.name ?? "Priya Sharma";

  const handleSuggest = () => {
    const suggestion = generateAiSuggestedReply(lead, repName);
    setDraft(suggestion);
    pushToast({
      title: "AI reply drafted",
      description: `Tailored for ${lead.stage} stage`,
      variant: "info",
    });
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    addMessage(lead.id, "rep", draft);
    setDraft("");
    pushToast({
      title: "Message sent (simulated)",
      description: "Appended to WhatsApp thread",
      variant: "success",
    });
  };

  return (
    <div className="flex h-full min-h-[540px] flex-col overflow-hidden rounded-[18px] border border-teal/25 bg-surface shadow-[var(--shadow-warm-sm)]">
      {/* Authentic WhatsApp panel header */}
      <div className="flex items-center justify-between border-b border-teal/15 bg-whatsapp px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal text-white">
            <MessageCircle className="h-4 w-4" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-display text-sm font-bold text-ink">
                WhatsApp Business
              </p>
              <LiveRadarDot tone="teal" />
            </div>
            <p className="text-[11px] text-teal font-medium tabular">
              {lead.phoneMasked} · Simulated thread
            </p>
          </div>
        </div>
        <Button variant="secondary" size="sm" onClick={handleSuggest}>
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          AI Suggest Reply
        </Button>
      </div>

      {/* Messages area */}
      <div className="flex-1 space-y-3 overflow-y-auto bg-whatsapp/45 bg-warm-dots p-4">
        {lead.messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center py-12 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-surface text-teal shadow-[var(--shadow-warm-sm)]">
              <MessageCircle className="h-5 w-5" />
            </div>
            <p className="font-display text-sm font-bold text-ink">
              Start the WhatsApp thread
            </p>
            <p className="mt-1 max-w-xs text-xs text-muted">
              Click &ldquo;AI Suggest Reply&rdquo; above to draft a stage-aware
              message in one click.
            </p>
          </div>
        ) : (
          lead.messages.map((m) => <MessageBubble key={m.id} message={m} />)
        )}
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSend}
        className="border-t border-border bg-surface p-3.5 space-y-2"
      >
        <textarea
          rows={3}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Write a WhatsApp message or click AI Suggest Reply…"
          className="w-full resize-none rounded-[12px] border border-border-strong bg-surface-elevated p-3 text-sm text-ink placeholder:text-muted/80 focus:border-teal focus:outline-none focus:ring-3 focus:ring-teal/15"
        />
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-muted">
            Demo mode — no real WhatsApp message is dispatched
          </span>
          <Button type="submit" variant="teal" size="sm" disabled={!draft.trim()}>
            <Send className="h-3.5 w-3.5" />
            Send Reply
          </Button>
        </div>
      </form>
    </div>
  );
}
