"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CalendarClock,
  Check,
  CheckCheck,
  Code2,
  Copy,
  MessageCircle,
  Shuffle,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { useDemoStore, type CaptureResult } from "@/lib/store";
import { INTEREST_OPTIONS, LEAD_SOURCES, type LeadSource } from "@/lib/types";
import { generateRandomLeadDraft } from "@/lib/leads";
import { Input } from "@/components/atoms/Input";
import { Select } from "@/components/atoms/Select";
import { Button } from "@/components/atoms/Button";
import { ScoreRing } from "@/components/atoms/ScoreRing";
import { Avatar } from "@/components/atoms/Avatar";
import { Badge } from "@/components/atoms/Badge";
import { NeuralScoreStateBadge } from "@/components/effects/RiveStateBadges";
import { formatINR } from "@/lib/utils";

const EMBED_SNIPPET = `<script src="https://demo.sentientdigital.in/embed.js" async></script>
<div data-sd-lead-form="home-interiors" data-accent="solar-orange"></div>`;

export function CaptureSimulator() {
  const captureLead = useDemoStore((s) => s.captureLead);
  const pushToast = useDemoStore((s) => s.pushToast);
  const assignStrategy = useDemoStore((s) => s.settings.assignStrategy);

  const [name, setName] = useState("Raghav Kulkarni");
  const [phoneRaw, setPhoneRaw] = useState("+91 98XXX XX456");
  const [email, setEmail] = useState("raghav.k@example.in");
  const [city, setCity] = useState("Bengaluru");
  const [source, setSource] = useState<LeadSource>("Website Form");
  const [interest, setInterest] = useState<string>(INTEREST_OPTIONS[1]);
  const [budget, setBudget] = useState("620000");
  const [intentNote, setIntentNote] = useState(
    "Got flat possession this month; looking for acrylic island kitchen quote and site visit."
  );

  // Animation pipeline steps: 0 idle, 1 received, 2 scoring, 3 assigned, 4 whatsapp typing, 5 done
  const [step, setStep] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [result, setResult] = useState<CaptureResult | null>(null);
  const [copied, setCopied] = useState(false);

  const fillRandom = () => {
    const draft = generateRandomLeadDraft();
    setName(draft.name);
    setPhoneRaw(draft.phoneRaw);
    setEmail(draft.email);
    setCity(draft.city);
    setSource(draft.source);
    setInterest(draft.interest);
    setBudget(String(draft.budget));
    setIntentNote(draft.intentNote);
    pushToast({
      title: "Generated sample Indian lead",
      description: `${draft.name} · ${draft.city} · ${formatINR(draft.budget)}`,
      variant: "info",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const captured = captureLead({
      name,
      phoneRaw,
      email,
      city,
      source,
      interest,
      budget: Number(budget) || 350000,
      intentNote,
    });

    setResult(captured);
    setStep(1);

    window.setTimeout(() => setStep(2), 450);
    window.setTimeout(() => setStep(3), 1450);
    window.setTimeout(() => setStep(4), 2150);
    window.setTimeout(() => {
      setStep(5);
      pushToast({
        title: `Lead live: ${captured.lead.name} (${captured.lead.score})`,
        description: `Assigned to ${captured.rep.name} · synced to Inbox & Pipeline`,
        variant: "success",
      });
    }, 3100);
  };

  const copyEmbed = async () => {
    try {
      await navigator.clipboard.writeText(EMBED_SNIPPET);
      setCopied(true);
      pushToast({ title: "Embed snippet copied", variant: "success" });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      pushToast({ title: "Select snippet manually to copy", variant: "warning" });
    }
  };

  const fillPreset = (tier: "hot" | "warm" | "cold") => {
    if (tier === "hot") {
      setName("Anirudh Menon");
      setPhoneRaw("+91 98XXX XX741");
      setEmail("anirudh.m@example.in");
      setCity("Bengaluru");
      setSource("Referral");
      setInterest("Turnkey Villa Interiors");
      setBudget("880000");
      setIntentNote("Keys received this month; floorplan ready, looking for urgent quote and site visit.");
    } else if (tier === "warm") {
      setName("Sneha Kulkarni");
      setPhoneRaw("+91 97XXX XX318");
      setEmail("sneha.k@example.in");
      setCity("Pune");
      setSource("Meta Ads");
      setInterest("Full 2BHK Interiors");
      setBudget("410000");
      setIntentNote("Comparing studios for next month possession; want budget estimate.");
    } else {
      setName("Kunal Verma");
      setPhoneRaw("+91 99XXX XX204");
      setEmail("kunal.v@example.in");
      setCity("Jaipur");
      setSource("Website Form");
      setInterest("Living & Dining Redesign");
      setBudget("150000");
      setIntentNote("Just browsing ideas for later next year.");
    }
    pushToast({
      title: `Loaded ${tier.toUpperCase()} scenario`,
      description: "Submit to see scoring & automation branches live",
      variant: "info",
    });
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Realistic Lead Form + Embed Snippet */}
      <div className="space-y-5 lg:col-span-5">
        <form
          onSubmit={handleSubmit}
          className="rounded-[12px] border border-border bg-surface p-6 shadow-[var(--shadow-warm-sm)] space-y-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Incoming Inquiry
              </span>
              <h2 className="mt-0.5 font-display text-lg font-semibold text-ink">
                Capture Lead Simulator
              </h2>
            </div>
            <Button variant="secondary" size="sm" onClick={fillRandom}>
              <Shuffle className="h-3.5 w-3.5" />
              Random
            </Button>
          </div>

          {/* Quick Scenario Presets — instant wow for demos */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-[8px] border border-border bg-surface-elevated p-2">
            <span className="px-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
              Presets:
            </span>
            <button
              type="button"
              onClick={() => fillPreset("hot")}
              className="rounded-[5px] bg-danger-soft px-2 py-1 text-[11px] font-semibold text-danger hover:brightness-95 cursor-pointer"
            >
              Hot ₹8.8L
            </button>
            <button
              type="button"
              onClick={() => fillPreset("warm")}
              className="rounded-[5px] bg-surface-tint px-2 py-1 text-[11px] font-semibold text-primary-deep hover:brightness-95 cursor-pointer"
            >
              Warm ₹4.1L
            </button>
            <button
              type="button"
              onClick={() => fillPreset("cold")}
              className="rounded-[5px] bg-cold-soft px-2 py-1 text-[11px] font-semibold text-cold hover:brightness-95 cursor-pointer"
            >
              Cold ₹1.5L
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-ink-soft">
                Full Name
              </label>
              <Input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-soft">
                Phone (auto-masked)
              </label>
              <Input
                required
                value={phoneRaw}
                onChange={(e) => setPhoneRaw(e.target.value)}
                className="mt-1 tabular"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-ink-soft">City</label>
              <Input
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-soft">Source</label>
              <Select
                value={source}
                onChange={(e) => setSource(e.target.value as LeadSource)}
                className="mt-1"
              >
                {LEAD_SOURCES.map((src) => (
                  <option key={src} value={src}>
                    {src}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-ink-soft">
                Interest
              </label>
              <Select
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="mt-1"
              >
                {INTEREST_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-soft">
                Budget (INR)
              </label>
              <Input
                type="number"
                min={50000}
                step={10000}
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="mt-1 tabular"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-ink-soft">Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-ink-soft">
              Inquiry Message / Intent Note
            </label>
            <textarea
              rows={2}
              value={intentNote}
              onChange={(e) => setIntentNote(e.target.value)}
              className="mt-1 w-full rounded-[10px] border border-border-strong bg-surface p-3 text-sm text-ink focus:border-primary focus:outline-none focus:ring-3 focus:ring-primary/15"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={step > 0 && step < 5}
          >
            <Sparkles className="h-4 w-4" />
            {step > 0 && step < 5
              ? "Running AI Qualification…"
              : "Submit & Watch AI Sequence"}
          </Button>
          <p className="text-center text-[11px] text-muted">
            Active assignment rule:{" "}
            <strong className="capitalize text-ink-soft">
              {assignStrategy.replace("-", " ")}
            </strong>{" "}
            · tweak weights in{" "}
            <Link href="/settings" className="text-primary underline">
              Settings
            </Link>
          </p>
        </form>

        {/* Embed form snippet card */}
        <div className="rounded-[18px] border border-border bg-surface p-5 shadow-[var(--shadow-warm-sm)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Code2 className="h-4 w-4 text-primary" />
              <h3 className="font-display text-sm font-bold text-ink">
                Drop-in Website Embed
              </h3>
            </div>
            <Button variant="secondary" size="sm" onClick={copyEmbed}>
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-teal" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy
                </>
              )}
            </Button>
          </div>
          <p className="mt-1 text-xs text-muted">
            Example snippet showing how this form embeds on any marketing page.
          </p>
          <pre className="mt-3 overflow-x-auto rounded-[12px] bg-ink p-3.5 font-mono text-[11px] leading-relaxed text-peach">
            {EMBED_SNIPPET}
          </pre>
        </div>
      </div>

      {/* Right: Live Animated AI Pipeline Timeline */}
      <div className="lg:col-span-7">
        <div className="rounded-[20px] border border-border bg-surface p-6 shadow-[var(--shadow-warm-md)] min-h-[540px] flex flex-col">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-teal">
                Real-time Orchestration
              </span>
              <h2 className="mt-0.5 font-display text-lg font-extrabold text-ink">
                AI Lead Journey Preview
              </h2>
            </div>
            <NeuralScoreStateBadge
              active={step > 0 && step < 5}
              className={step >= 5 ? "text-teal" : "text-primary"}
            />
          </div>

          {step === 0 || !result ? (
            <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-tint text-primary shadow-[var(--shadow-warm-sm)]">
                <Sparkles className="h-7 w-7" />
              </div>
              <h3 className="font-display text-lg font-extrabold text-ink">
                Submit a lead to watch it come alive
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-muted">
                In ~3 seconds you&apos;ll see rule-based AI scoring with transparent
                point reasons, live rep assignment, instant WhatsApp follow-up, and
                automatic sync into Inbox, Pipeline & Dashboard.
              </p>
            </div>
          ) : (
            <div className="mt-5 flex-1 space-y-4">
              {/* Step 1: Received */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between rounded-[14px] border border-border bg-surface-elevated p-4"
              >
                <div>
                  <Badge tone="orange" dot>
                    Step 01 · Captured
                  </Badge>
                  <p className="mt-1.5 font-display text-sm font-bold text-ink">
                    {result.lead.name} · {result.lead.city}
                  </p>
                  <p className="text-xs text-muted tabular">
                    {result.lead.phoneMasked} · {result.lead.source} ·{" "}
                    {formatINR(result.lead.budget)}
                  </p>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-soft text-teal">
                  <Check className="h-4 w-4" />
                </span>
              </motion.div>

              {/* Step 2: AI Scoring */}
              <AnimatePresence>
                {step >= 2 && (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-[14px] border border-primary/25 bg-surface-tint/60 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex-1 min-w-[200px]">
                        <Badge tone="orange">Step 02 · AI Qualification</Badge>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {result.lead.scoreReasons.map((r, i) => (
                            <motion.span
                              key={i}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: i * 0.1 }}
                              className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-surface px-2.5 py-1 text-[11px] font-medium text-ink-soft"
                            >
                              {r.label}
                              <strong className="font-display text-primary-deep tabular">
                                +{r.points}
                              </strong>
                            </motion.span>
                          ))}
                        </div>
                      </div>
                      <ScoreRing
                        score={result.lead.score}
                        size={76}
                        strokeWidth={6}
                        showLabel
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Step 3: Assigned */}
              <AnimatePresence>
                {step >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between gap-3 rounded-[14px] border border-border bg-surface-elevated p-4"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar
                        name={result.rep.name}
                        initials={result.rep.initials}
                        tone={result.rep.accentTone}
                      />
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-primary-deep uppercase tracking-wider">
                          <UserCheck className="h-3.5 w-3.5" />
                          Step 03 · Auto-Assigned
                        </div>
                        <p className="font-display text-sm font-bold text-ink">
                          {result.rep.name} ({result.rep.role})
                        </p>
                        <p className="text-xs text-muted">
                          {result.assignmentRationale}
                        </p>
                      </div>
                    </div>
                    <Badge tone="teal">{result.rep.baseConversionRate}% win</Badge>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Step 4 & 5: WhatsApp preview */}
              <AnimatePresence>
                {step >= 4 && (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-[14px] border border-teal/25 bg-whatsapp p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal">
                        <MessageCircle className="h-3.5 w-3.5" />
                        Step 04 · Instant WhatsApp
                      </span>
                      {step === 5 && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal tabular">
                          <CheckCheck className="h-3.5 w-3.5" />
                          Sent in {result.lead.responseTimeSec}s
                        </span>
                      )}
                    </div>

                    {result.whatsappPreview ? (
                      step === 4 ? (
                        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-2 text-xs text-muted">
                          AI is drafting reply
                          <span className="inline-flex gap-1 ml-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-teal animate-bounce" />
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-teal animate-bounce"
                              style={{ animationDelay: "120ms" }}
                            />
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-teal animate-bounce"
                              style={{ animationDelay: "240ms" }}
                            />
                          </span>
                        </div>
                      ) : (
                        <div className="mt-3 rounded-[12px] rounded-tl-[4px] border border-teal/20 bg-surface p-3.5 text-sm leading-relaxed text-ink shadow-[var(--shadow-warm-sm)]">
                          {result.whatsappPreview}
                        </div>
                      )
                    ) : (
                      <p className="mt-2 text-xs text-muted">
                        Instant WhatsApp rule is currently paused in Automations —
                        turn it on to trigger automatically.
                      </p>
                    )}

                    {step === 5 && result.scheduledFollowUps.length > 0 && (
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-ink-soft">
                        <CalendarClock className="h-3.5 w-3.5 text-teal" />
                        <span>Auto-queued:</span>
                        {result.scheduledFollowUps.map((f) => (
                          <span
                            key={f}
                            className="rounded-full bg-surface px-2.5 py-0.5 font-medium border border-teal/20"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Step 5 CTA links */}
              {step === 5 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-wrap items-center gap-3 pt-2"
                >
                  <Link href={`/leads/${result.lead.id}`}>
                    <Button variant="dark" size="sm">
                      Open Lead Workspace
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                  <Link href="/pipeline">
                    <Button variant="secondary" size="sm">
                      View in Pipeline
                    </Button>
                  </Link>
                  <Link href="/dashboard">
                    <Button variant="ghost" size="sm">
                      See Dashboard Impact
                    </Button>
                  </Link>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
