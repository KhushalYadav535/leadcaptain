const ITEMS = [
  "Lead capture",
  "AI qualification",
  "WhatsApp follow-ups",
  "Rep routing",
  "Sales pipeline",
  "Campaign attribution",
  "Retention cadences",
  "INR forecasting",
];

export function LandingMarquee() {
  return (
    <section
      aria-label="Capabilities"
      className="marquee-wrap overflow-hidden border-y border-border bg-surface-elevated py-4"
    >
      <div className="flex w-max animate-marquee items-center gap-10">
        {[...ITEMS, ...ITEMS, ...ITEMS].map((item, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink-soft whitespace-nowrap">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-primary/60" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
}
