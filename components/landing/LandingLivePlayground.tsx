"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, CheckCheck, Play, RotateCcw } from "lucide-react";
import { useDemoStore } from "@/lib/store";
import { computeLeadScore } from "@/lib/leads";
import { ScoreRing } from "@/components/atoms/ScoreRing";
import { Button } from "@/components/atoms/Button";
import { cn, formatINR } from "@/lib/utils";

const CITIES = ["Bengaluru", "Mumbai", "Pune", "Jaipur"] as const;
const SOURCES = ["Referral", "WhatsApp", "Meta Ads", "Website Form"] as const;

/**
 * Unforgettable interactive hero playground right on `/`.
 * Visitors drag the budget slider (live score updates instantly!), pick city/source,
 * click "Run 60s simulation", watch the stopwatch tick & each step light up,
 * and can commit the exact lead straight into the live workspace store.
 */
export function LandingLivePlayground() {
  const router = useRouter();
  const settings = useDemoStore((s) => s.settings);
  const captureLead = useDemoStore((s) => s.captureLead);
  const pushToast = useDemoStore((s) => s.pushToast);

  const [budget, setBudget] = useState(640000);
  const [city, setCity] = useState<(typeof CITIES)[number]>("Bengaluru");
  const [source, setSource] = useState<(typeof SOURCES)[number]>("Referral");
  const [phase, setPhase] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const timerRef = useRef<number | null>(null);
  const timeoutsRef = useRef<number[]>([]);

  const preview = useMemo(
    () =>
      computeLeadScore(
        {
          budget,
          city,
          source,
          interest: budget >= 600000 ? "Modular Kitchen (Island)" : "Modular Kitchen (L-Shape)",
          intentNote:
            budget >= 500000
              ? "Keys received this month; floorplan ready for quote."
              : "Exploring modular kitchen finishes and budget estimate.",
          email: "visitor@example.in",
        },
        settings
      ),
    [budget, city, source, settings]
  );

  const clearTimers = () => {
    if (timerRef.current !== null) window.cancelAnimationFrame(timerRef.current);
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const runSimulation = () => {
    clearTimers();
    setPhase(1);
    setElapsedMs(0);

    const start = performance.now();
    const tick = (now: number) => {
      const diff = now - start;
      if (diff >= 1800) {
        setElapsedMs(16000); // stylized 16.0s real-world SLA equivalent
        return;
      }
      setElapsedMs(Math.round((diff / 1800) * 16000));
      timerRef.current = window.requestAnimationFrame(tick);
    };
    timerRef.current = window.requestAnimationFrame(tick);

    timeoutsRef.current = [
      window.setTimeout(() => setPhase(2), 450),
      window.setTimeout(() => setPhase(3), 980),
      window.setTimeout(() => setPhase(4), 1550),
    ];
  };

  const resetSim = () => {
    clearTimers();
    setPhase(0);
    setElapsedMs(0);
  };

  const saveAndOpen = () => {
    const res = captureLead({
      name: "Demo Visitor",
      phoneRaw: "+91 98XXX XX901",
      email: "visitor@example.in",
      city,
      source,
      interest: budget >= 600000 ? "Modular Kitchen (Island)" : "Modular Kitchen (L-Shape)",
      budget,
      intentNote:
        budget >= 500000
          ? "Keys received this month; floorplan ready for quote."
          : "Exploring modular kitchen finishes and budget estimate.",
    });
    pushToast({
      title: `Saved to workspace — ${res.lead.score}/100 (${res.lead.band})`,
      description: `Assigned to ${res.rep.name}`,
      variant: "success",
    });
    router.push(`/leads/${res.lead.id}`);
  };

  const displaySeconds = (elapsedMs / 1000).toFixed(1).padStart(4, "0");

  return (
    <section
      id="playground"
      className="border-b border-border bg-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Try it right here
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[38px]">
              Drag the budget. Watch the engine react.
            </h2>
          </div>
          <div className="flex items-center gap-3 font-mono text-xs text-muted">
            <span>Simulated reply clock</span>
            <span className="rounded-[6px] border border-border-strong bg-surface-tint px-3 py-1.5 text-[15px] font-semibold tabular text-ink">
              {displaySeconds}s
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 rounded-[14px] border border-border-strong/80 bg-surface-elevated p-6 shadow-[var(--shadow-warm-md)] lg:grid-cols-12 lg:p-8">
          {/* Left: tactile controls */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="pg-budget"
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-muted"
                >
                  Project budget
                </label>
                <span className="font-display text-2xl font-semibold tabular tracking-[-0.03em] text-ink">
                  {formatINR(budget)}
                </span>
              </div>
              <input
                id="pg-budget"
                type="range"
                min={140000}
                max={960000}
                step={20000}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="mt-3 w-full accent-primary cursor-pointer"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-muted">
                <span>₹1.4L</span>
                <span>₹5.5L</span>
                <span>₹9.6L</span>
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                City
              </p>
              <div className="flex flex-wrap gap-2">
                {CITIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCity(c)}
                    className={cn(
                      "rounded-[7px] border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      city === c
                        ? "border-ink bg-ink text-canvas"
                        : "border-border-strong bg-surface text-ink-soft hover:border-ink/40"
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Channel source
              </p>
              <div className="flex flex-wrap gap-2">
                {SOURCES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSource(s)}
                    className={cn(
                      "rounded-[7px] border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      source === s
                        ? "border-primary bg-primary text-white"
                        : "border-border-strong bg-surface text-ink-soft hover:border-primary/50"
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button variant="dark" size="lg" onClick={runSimulation}>
                <Play className="h-3.5 w-3.5 fill-canvas" />
                {phase === 0 ? "Run live sequence" : "Replay sequence"}
              </Button>
              {phase > 0 && (
                <Button variant="secondary" size="lg" onClick={resetSim}>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </Button>
              )}
            </div>
          </div>

          {/* Right: live score ring + animated 4-stage track */}
          <div className="flex flex-col justify-between rounded-[12px] border border-border bg-surface p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-6 border-b border-border pb-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Live calculated score
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-ink">
                  {preview.band === "Hot"
                    ? "Hot priority — instant alert"
                    : preview.band === "Warm"
                    ? "Warm — active follow-up"
                    : "Cold — nurture drip queued"}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {preview.reasons.slice(0, 3).map((r, i) => (
                    <span
                      key={i}
                      className="rounded-[5px] border border-border bg-surface-elevated px-2 py-0.5 text-[11px] text-ink-soft"
                    >
                      {r.category} <strong className="tabular text-primary">+{r.points}</strong>
                    </span>
                  ))}
                </div>
              </div>
              <ScoreRing score={preview.score} size={96} strokeWidth={7} showLabel />
            </div>

            {/* Interactive 4-step live sequence */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { idx: 1, title: "Captured", detail: `${source} · ${city}` },
                { idx: 2, title: "Qualified", detail: `${preview.score}/100 · ${preview.band}` },
                { idx: 3, title: "Assigned", detail: city === "Jaipur" ? "Rohan Kulkarni" : "Priya Sharma" },
                { idx: 4, title: "WhatsApp sent", detail: "Personalized draft · 16s" },
              ].map((st) => {
                const done = phase >= st.idx;
                return (
                  <motion.div
                    key={st.idx}
                    animate={{
                      borderColor: done
                        ? st.idx === 4
                          ? "var(--color-teal)"
                          : "var(--color-ink)"
                        : "var(--color-border)",
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-[9px] border px-4 py-3 transition-colors",
                      done && st.idx === 4
                        ? "bg-whatsapp"
                        : done
                        ? "bg-surface-tint"
                        : "bg-surface-elevated/60"
                    )}
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        0{st.idx} · {st.title}
                      </p>
                      <p className="mt-0.5 text-[13px] font-semibold text-ink">
                        {done ? st.detail : "Waiting…"}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-full border text-xs transition-all",
                        done && st.idx === 4
                          ? "border-teal bg-teal text-white"
                          : done
                          ? "border-ink bg-ink text-canvas"
                          : "border-border-strong text-transparent"
                      )}
                    >
                      {st.idx === 4 ? (
                        <CheckCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Check className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <AnimatePresence>
              {phase === 4 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4"
                >
                  <p className="text-xs text-teal font-medium">
                    Simulation complete — save this lead into your live inbox?
                  </p>
                  <Button variant="teal" size="sm" onClick={saveAndOpen}>
                    Push to Dashboard
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
