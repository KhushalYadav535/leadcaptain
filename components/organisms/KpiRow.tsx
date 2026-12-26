"use client";

import { Clock, IndianRupee, Sparkles, Trophy, Users } from "lucide-react";
import { useDemoStore } from "@/lib/store";
import { StatCard } from "@/components/molecules/StatCard";
import { NumberTicker } from "@/components/effects/NumberTicker";
import { formatINRCompact } from "@/lib/utils";

export function KpiRow() {
  const leads = useDemoStore((s) => s.leads);

  const dayAgo = Date.now() - 24 * 3_600_000;
  const leadsToday = leads.filter(
    (l) => new Date(l.createdAt).getTime() >= dayAgo
  ).length;

  const responseList = leads.filter((l) => l.responseTimeSec > 0);
  const avgResponseSec = responseList.length
    ? Math.round(
        responseList.reduce((acc, l) => acc + l.responseTimeSec, 0) /
          responseList.length
      )
    : 0;

  const qualifiedCount = leads.filter((l) =>
    ["Qualified", "Proposal Sent", "Negotiation", "Won"].includes(l.stage)
  ).length;
  const qualRate = leads.length
    ? Math.round((qualifiedCount / leads.length) * 100)
    : 0;

  const openPipeline = leads
    .filter((l) => l.stage !== "Won" && l.stage !== "Lost")
    .reduce((acc, l) => acc + l.dealValue, 0);

  const wonLeads = leads.filter((l) => l.stage === "Won");
  const wonRevenue = wonLeads.reduce((acc, l) => acc + l.dealValue, 0);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      <StatCard
        index={0}
        label="Leads (24h)"
        value={<NumberTicker value={leadsToday} />}
        trend={`${leads.length} total`}
        trendTone="orange"
        sublabel="live in inbox"
        icon={<Users className="h-4 w-4" />}
        accent="orange"
      />
      <StatCard
        index={1}
        label="Avg First Reply"
        value={<NumberTicker value={avgResponseSec} suffix="s" />}
        trend={avgResponseSec <= 60 ? "Under SLA" : "Needs tune"}
        trendTone={avgResponseSec <= 60 ? "teal" : "danger"}
        sublabel="WhatsApp target <60s"
        icon={<Clock className="h-4 w-4" />}
        accent="teal"
      />
      <StatCard
        index={2}
        label="Qualification Rate"
        value={<NumberTicker value={qualRate} suffix="%" />}
        trend={`${qualifiedCount} leads`}
        trendTone="teal"
        sublabel="AI scored & vetted"
        icon={<Sparkles className="h-4 w-4" />}
        accent="amber"
      />
      <StatCard
        index={3}
        label="Open Pipeline"
        value={formatINRCompact(openPipeline)}
        trend={`${leads.filter((l) => l.stage !== "Won" && l.stage !== "Lost").length} open`}
        trendTone="orange"
        sublabel="active opportunities"
        icon={<IndianRupee className="h-4 w-4" />}
        accent="orange"
      />
      <StatCard
        index={4}
        label="Won Revenue"
        value={formatINRCompact(wonRevenue)}
        trend={`${wonLeads.length} closed`}
        trendTone="teal"
        sublabel="this month"
        icon={<Trophy className="h-4 w-4" />}
        accent="teal"
      />
    </div>
  );
}
