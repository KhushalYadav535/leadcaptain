import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const MODULES = [
  {
    num: "01",
    title: "Live Lead Capture",
    desc: "Interactive intake form, random Indian lead generator, animated qualification sequence, and copyable embed snippet.",
    href: "/capture",
  },
  {
    num: "02",
    title: "AI Qualification",
    desc: "Adjustable scoring sliders for budget, intent keywords, source quality, and city serviceability with live preview.",
    href: "/settings",
  },
  {
    num: "03",
    title: "WhatsApp Automation",
    desc: "Editable merge-token templates, rule toggles that affect capture in real time, and one-click stage-aware AI drafts.",
    href: "/automations",
  },
  {
    num: "04",
    title: "Sales Pipeline",
    desc: "Seven-stage Kanban board with drag-and-drop and dropdown moves, INR column totals, Lost reasons, and Won confetti.",
    href: "/pipeline",
  },
  {
    num: "05",
    title: "Campaign Attribution",
    desc: "Track spend, leads, CPL, qualified percentage, and ROAS across Meta Lead Ads, Google Search, WhatsApp, and referrals.",
    href: "/campaigns",
  },
  {
    num: "06",
    title: "Leads Inbox & Export",
    desc: "Keyboard search (/), multi-facet filtering, sorting, bulk rep assignment, and real CSV export with masked numbers.",
    href: "/leads",
  },
];

/**
 * Seamless Swiss hairline-ruled 2x3 index grid (zero floating gap cards).
 */
export function LandingModules() {
  return (
    <section id="modules" className="border-t border-border bg-canvas py-24 sm:py-32">
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Suite architecture
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[38px]">
              Six integrated modules.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-soft">
            Select any module to open it directly inside the live workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 border-t border-l border-border md:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m) => (
            <Link
              key={m.num}
              href={m.href}
              className="group flex flex-col justify-between border-r border-b border-border bg-canvas p-8 transition-colors duration-200 hover:bg-surface"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-muted">
                    {m.num}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </div>
                <h3 className="mt-8 font-display text-xl font-semibold tracking-[-0.02em] text-ink group-hover:text-primary transition-colors">
                  {m.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-ink-soft">
                  {m.desc}
                </p>
              </div>
              <span className="mt-8 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-muted group-hover:text-ink transition-colors">
                Open {m.href}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
