const CASES = [
  {
    num: "01",
    vertical: "Home Interiors & Modular Kitchens",
    ticket: "₹2L – ₹8L",
    note: "Active in this demo — qualifies possession timeline, city hubs, and layouts prior to studio visits.",
    active: true,
  },
  {
    num: "02",
    vertical: "Real Estate Developers",
    ticket: "₹45L – ₹3Cr",
    note: "Routes Meta portal inquiries to site managers with instant brochure WhatsApp sequences.",
    active: false,
  },
  {
    num: "03",
    vertical: "Coaching & EdTech",
    ticket: "₹25k – ₹1.5L",
    note: "Scores batch intent, sends demo-class slots automatically, and follows up stalled inquiries.",
    active: false,
  },
  {
    num: "04",
    vertical: "Clinics & Aesthetics",
    ticket: "₹15k – ₹2L",
    note: "Confirms consultation windows politely within seconds and reduces front-desk no-shows.",
    active: false,
  },
];

export function LandingUseCases() {
  return (
    <section id="cases" className="border-t border-border bg-canvas py-24 sm:py-32">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Industries
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[38px]">
              Built for high-consideration Indian sales.
            </h2>
          </div>
          <p className="max-w-xs text-sm text-ink-soft">
            One core workflow tuned to the ticket size and buying cycle of your business.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {CASES.map((c) => (
            <div
              key={c.num}
              className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
            >
              <span className="font-mono text-[11px] text-muted sm:col-span-1">
                {c.num}
              </span>
              <h3 className="font-display text-lg font-semibold text-ink sm:col-span-4 flex items-center gap-2.5">
                {c.vertical}
                {c.active && (
                  <span className="rounded-[4px] bg-surface-tint px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-primary border border-primary/20">
                    Demo
                  </span>
                )}
              </h3>
              <span className="font-mono text-xs text-muted tabular sm:col-span-2">
                {c.ticket}
              </span>
              <p className="text-[14px] leading-relaxed text-ink-soft sm:col-span-5">
                {c.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
