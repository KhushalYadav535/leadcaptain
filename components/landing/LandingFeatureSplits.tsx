import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LeadCaptureFlowAnimation } from "@/components/landing/LeadCaptureFlowAnimation";

export function LandingFeatureSplits() {
  return (
    <section className="border-t border-border bg-surface-elevated py-24 sm:py-32">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Interactive Animated Beam Lead Capture Hub (replaces torus knot!) */}
          <div className="lg:col-span-7">
            <LeadCaptureFlowAnimation />
          </div>

          {/* Calm editorial spec explanation */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Live routing engine
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[38px]">
              Watch every lead travel from click to reply.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.68] text-ink-soft">
              Instead of guessing which ad or form converts, every channel feeds
              straight into one transparent AI router — scoring intent, picking the
              right advisor, and firing WhatsApp in seconds.
            </p>

            <div className="mt-8 divide-y divide-border border-y border-border text-[13.5px]">
              {[
                { label: "Assignment modes", value: "Round-robin · Least loaded · Top closer" },
                { label: "Privacy standard", value: "Middle phone digits masked globally" },
                { label: "Persistence", value: "Local browser storage (sd-growth-demo-v1)" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex flex-wrap items-center justify-between gap-2 py-3.5"
                >
                  <span className="text-muted">{row.label}</span>
                  <span className="font-medium text-ink">{row.value}</span>
                </div>
              ))}
            </div>

            <Link
              href="/settings"
              className="mt-8 inline-flex items-center gap-1.5 border-b border-ink/30 pb-1 text-[14px] font-medium text-ink hover:border-primary hover:text-primary transition-colors"
            >
              Adjust scoring weights
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
