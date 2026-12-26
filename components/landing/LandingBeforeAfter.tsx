"use client";

import { useRef, useState } from "react";
import { CheckCheck, MoveHorizontal, X } from "lucide-react";

/**
 * Tactile Before / After draggable split comparator.
 * Lets visitors physically drag the hairline handle between "Without Sentient"
 * (slow manual spreadsheet chaos) and "With Sentient" (16s AI orchestration).
 */
export function LandingBeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(52); // %
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(12, Math.min(88, pct)));
  };

  return (
    <section className="border-b border-border bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              The difference
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[38px]">
              Drag to compare your Monday morning.
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Drag handle ↔ or use arrow keys
          </p>
        </div>

        <div
          ref={containerRef}
          onPointerMove={(e) => {
            if (dragging) updateFromClientX(e.clientX);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
          onClick={(e) => updateFromClientX(e.clientX)}
          className="relative h-[430px] w-full overflow-hidden rounded-[14px] border border-border-strong bg-surface select-none shadow-[var(--shadow-warm-md)] sm:h-[400px]"
        >
          {/* RIGHT BASE LAYER: WITH SENTIENT */}
          <div className="absolute inset-0 flex flex-col justify-between bg-surface p-7 sm:p-10">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal font-semibold">
                With Sentient
              </span>
              <span className="font-mono text-xs tabular text-teal font-medium">
                16s median reply
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 my-auto">
              {[
                { label: "First WhatsApp", title: "Delivered in 16s", sub: "Personalized with city & budget" },
                { label: "Lead Score", title: "94 / 100 · Hot", sub: "4 transparent reason factors" },
                { label: "Follow-up", title: "Day 1 · 3 · 7 set", sub: "Auto-stops when buyer replies" },
              ].map((card) => (
                <div
                  key={card.label}
                  className="rounded-[10px] border border-teal/25 bg-whatsapp/65 p-5"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-teal">
                    <span>{card.label}</span>
                    <CheckCheck className="h-3.5 w-3.5" />
                  </div>
                  <p className="mt-3 font-display text-lg font-semibold text-ink">
                    {card.title}
                  </p>
                  <p className="mt-1 text-xs text-ink-soft">{card.sub}</p>
                </div>
              ))}
            </div>

            <p className="text-xs text-muted">
              Zero missed leads · live INR pipeline · Undoable Kanban
            </p>
          </div>

          {/* LEFT CLIPPED LAYER: WITHOUT SENTIENT */}
          <div
            className="absolute inset-0 flex flex-col justify-between bg-surface-sand p-7 sm:p-10"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted font-semibold">
                Without Sentient
              </span>
              <span className="font-mono text-xs tabular text-danger font-medium">
                4h 18m avg reply
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 my-auto opacity-85">
              {[
                { label: "Meta Lead Sheet", title: "Unread · Row #84", sub: "Downloaded manually next day" },
                { label: "Qualification", title: "No priority score", sub: "Reps call cold inquiries first" },
                { label: "WhatsApp", title: "No follow-up logged", sub: "Buyer already booked another studio" },
              ].map((card) => (
                <div
                  key={card.label}
                  className="rounded-[10px] border border-border-strong bg-surface/65 p-5"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-muted">
                    <span>{card.label}</span>
                    <X className="h-3.5 w-3.5 text-danger" />
                  </div>
                  <p className="mt-3 font-display text-lg font-semibold text-ink-soft">
                    {card.title}
                  </p>
                  <p className="mt-1 text-xs text-muted">{card.sub}</p>
                </div>
              ))}
            </div>

            <p className="text-xs text-muted">
              Lost screenshots · stale Excel sheets · forgotten callbacks
            </p>
          </div>

          {/* Draggable Divider Line & Handle */}
          <div
            style={{ left: `${split}%` }}
            className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -ml-px bg-ink"
          >
            <button
              type="button"
              role="slider"
              aria-label="Compare before and after"
              aria-valuemin={12}
              aria-valuemax={88}
              aria-valuenow={Math.round(split)}
              onPointerDown={(e) => {
                e.stopPropagation();
                setDragging(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") setSplit((s) => Math.max(12, s - 5));
                if (e.key === "ArrowRight") setSplit((s) => Math.min(88, s + 5));
              }}
              className="pointer-events-auto absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink bg-surface text-ink shadow-[var(--shadow-warm-lg)] transition-transform hover:scale-105 cursor-ew-resize"
            >
              <MoveHorizontal className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
