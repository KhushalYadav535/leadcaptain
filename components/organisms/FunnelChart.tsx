"use client";

import { useDemoStore } from "@/lib/store";
import { ChartCard } from "@/components/molecules/ChartCard";
import { FunnelStep } from "@/components/molecules/FunnelStep";

export function FunnelChart() {
  const leads = useDemoStore((s) => s.leads);

  const totalLeads = leads.length;
  const visitors = Math.max(420, totalLeads * 34);
  const qualified = leads.filter((l) =>
    ["Qualified", "Proposal Sent", "Negotiation", "Won"].includes(l.stage)
  ).length;
  const proposals = leads.filter((l) =>
    ["Proposal Sent", "Negotiation", "Won"].includes(l.stage)
  ).length;
  const won = leads.filter((l) => l.stage === "Won").length;

  const steps = [
    { label: "Site & Ad Visitors", count: visitors, rate: 100, tone: "amber" as const },
    {
      label: "Leads Captured",
      count: totalLeads,
      rate: Math.round((totalLeads / visitors) * 1000) / 10,
      tone: "orange" as const,
    },
    {
      label: "AI Qualified",
      count: qualified,
      rate: totalLeads ? Math.round((qualified / totalLeads) * 100) : 0,
      tone: "orange" as const,
    },
    {
      label: "Proposals Sent",
      count: proposals,
      rate: totalLeads ? Math.round((proposals / totalLeads) * 100) : 0,
      tone: "amber" as const,
    },
    {
      label: "Deals Won",
      count: won,
      rate: totalLeads ? Math.round((won / totalLeads) * 100) : 0,
      tone: "teal" as const,
    },
  ];

  return (
    <ChartCard
      title="Conversion Funnel"
      subtitle="Live progression computed from active workspace leads"
    >
      <div className="space-y-4">
        {steps.map((s, i) => (
          <FunnelStep
            key={s.label}
            label={s.label}
            count={s.count}
            maxCount={i === 0 ? visitors : totalLeads}
            rate={s.rate}
            tone={s.tone}
            index={i}
          />
        ))}
      </div>
    </ChartCard>
  );
}
