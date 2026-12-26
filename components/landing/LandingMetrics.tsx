"use client";

import { NumberTicker } from "@/components/effects/NumberTicker";

const METRICS = [
  { value: 18, suffix: "s", label: "Median first reply time" },
  { value: 3.1, decimals: 1, suffix: "×", label: "More qualified meetings" },
  { value: 38, suffix: "%", label: "Lift in closed-won rate" },
  { value: 94, suffix: "%", label: "Automated follow-up coverage" },
];

export function LandingMetrics() {
  return (
    <section className="border-t border-border bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-y-10 gap-x-8 lg:grid-cols-4">
          {METRICS.map((m, i) => (
            <div
              key={m.label}
              className={
                i > 0 ? "lg:border-l lg:border-border lg:pl-8" : undefined
              }
            >
              <p className="font-display text-4xl font-semibold tracking-[-0.04em] tabular text-ink sm:text-[56px] leading-none">
                <NumberTicker
                  value={m.value}
                  decimals={m.decimals}
                  suffix={m.suffix}
                />
              </p>
              <p className="mt-3 text-[13px] text-muted">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
