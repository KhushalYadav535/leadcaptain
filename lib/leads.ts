import {
  AssignStrategy,
  INTEREST_OPTIONS,
  Lead,
  LeadSource,
  LeadStage,
  SalesRep,
  ScoreBand,
  ScoreReason,
  ScoringWeights,
  SettingsState,
} from "./types";
import { formatINR } from "./utils";

/** Masks Indian phone numbers so middle digits are never exposed. */
export function maskIndianPhone(raw: string): string {
  const withoutCountry = raw.trim().replace(/^\+?91[\s-]+/, "");
  const digits = withoutCountry.replace(/\D/g, "");
  const local = digits.length > 10 ? digits.slice(-10) : digits;
  const start = local.slice(0, 2).padEnd(2, "9");
  const end = local.slice(-3).padStart(3, "0");
  return `+91 ${start}XXX XX${end}`;
}

export function getScoreBand(score: number): ScoreBand {
  if (score >= 76) return "Hot";
  if (score >= 48) return "Warm";
  return "Cold";
}

const SOURCE_BASE_POINTS: Record<LeadSource, number> = {
  Referral: 18,
  "Walk-in": 17,
  WhatsApp: 15,
  "Google Ads": 14,
  "Website Form": 12,
  "Meta Ads": 10,
};

const HIGH_INTENT_KEYWORDS = [
  "possession",
  "ready",
  "immediate",
  "this month",
  "next month",
  "budget",
  "quote",
  "visit",
  "floorplan",
  "floor plan",
  "turnkey",
  "island",
  "3bhk",
  "villa",
  "urgent",
  "shifting",
  "site visit",
  "acrylic",
  "pu finish",
];

export interface ScoreInput {
  budget: number;
  city: string;
  source: LeadSource;
  interest: string;
  intentNote: string;
  email?: string;
}

/**
 * Transparent rule-based AI lead scoring engine.
 * Settings weights (0.5 - 2.0) genuinely change computed outcomes.
 */
export function computeLeadScore(
  input: ScoreInput,
  settings: Pick<
    SettingsState,
    "scoringWeights" | "servedCities" | "targetTicketMin" | "targetTicketMax"
  >
): { score: number; band: ScoreBand; reasons: ScoreReason[] } {
  const w: ScoringWeights = settings.scoringWeights;
  const reasons: ScoreReason[] = [];

  // 1. Budget fit (raw max 28)
  let rawBudget = 8;
  let budgetLabel = "Budget below ₹2L target";
  if (input.budget >= settings.targetTicketMax * 0.85) {
    rawBudget = 28;
    budgetLabel = `High-ticket budget (${formatINR(input.budget)})`;
  } else if (input.budget >= 400000) {
    rawBudget = 24;
    budgetLabel = `Ideal mid-premium budget (${formatINR(input.budget)})`;
  } else if (input.budget >= settings.targetTicketMin) {
    rawBudget = 18;
    budgetLabel = `Matches ticket floor (${formatINR(input.budget)})`;
  } else if (input.budget >= 150000) {
    rawBudget = 11;
    budgetLabel = `Entry budget (${formatINR(input.budget)})`;
  }
  const budgetPts = Math.round(rawBudget * w.budget);
  reasons.push({ label: budgetLabel, points: budgetPts, category: "budget" });

  // 2. City serviceability (raw max 20)
  const served = settings.servedCities.some(
    (c) => c.toLowerCase() === input.city.trim().toLowerCase()
  );
  const rawCity = served ? 20 : 6;
  const cityPts = Math.round(rawCity * w.city);
  reasons.push({
    label: served
      ? `${input.city} studio & site-team served`
      : `${input.city} outside primary studio hub`,
    points: cityPts,
    category: "city",
  });

  // 3. Intent keywords & scope (raw max 28)
  const haystack = `${input.interest} ${input.intentNote}`.toLowerCase();
  const matchedKeywords = HIGH_INTENT_KEYWORDS.filter((kw) =>
    haystack.includes(kw)
  );
  const isFullHome = /3bhk|villa|turnkey|island/i.test(input.interest);
  const rawIntent = Math.min(
    28,
    10 + matchedKeywords.length * 4 + (isFullHome ? 8 : 2)
  );
  const intentPts = Math.round(rawIntent * w.intent);
  const intentSummary =
    matchedKeywords.length > 0
      ? `Intent signals: ${matchedKeywords.slice(0, 2).join(", ")}`
      : "Standard discovery inquiry";
  reasons.push({ label: intentSummary, points: intentPts, category: "intent" });

  // 4. Source quality (raw max 18)
  const rawSource = SOURCE_BASE_POINTS[input.source] ?? 10;
  const sourcePts = Math.round(rawSource * w.source);
  reasons.push({
    label: `${input.source} channel quality`,
    points: sourcePts,
    category: "source",
  });

  // 5. Profile completeness (flat bonus up to 6)
  const completePts =
    input.email && input.email.includes("@") && input.intentNote.trim().length > 12
      ? 6
      : 3;
  reasons.push({
    label:
      completePts === 6
        ? "Complete brief & verified contact"
        : "Partial inquiry brief",
    points: completePts,
    category: "completeness",
  });

  const total = Math.max(
    18,
    Math.min(
      98,
      reasons.reduce((sum, r) => sum + r.points, 0)
    )
  );

  return {
    score: total,
    band: getScoreBand(total),
    reasons,
  };
}

/**
 * Assigns a sales rep according to the active Settings strategy.
 */
export function selectAssignedRep(
  strategy: AssignStrategy,
  reps: SalesRep[],
  leads: Lead[],
  roundRobinCursor: number
): { rep: SalesRep; rationale: string; nextCursor: number } {
  const activeCounts = new Map<string, number>();
  for (const rep of reps) activeCounts.set(rep.id, 0);
  for (const lead of leads) {
    if (lead.stage !== "Won" && lead.stage !== "Lost") {
      activeCounts.set(
        lead.assignedRepId,
        (activeCounts.get(lead.assignedRepId) ?? 0) + 1
      );
    }
  }

  if (strategy === "least-loaded") {
    const sorted = [...reps].sort((a, b) => {
      const loadA = (activeCounts.get(a.id) ?? 0) / Math.max(1, a.capacity);
      const loadB = (activeCounts.get(b.id) ?? 0) / Math.max(1, b.capacity);
      return loadA - loadB;
    });
    const chosen = sorted[0];
    const current = activeCounts.get(chosen.id) ?? 0;
    return {
      rep: chosen,
      rationale: `Least loaded (${current}/${chosen.capacity} active deals)`,
      nextCursor: roundRobinCursor,
    };
  }

  if (strategy === "top-performer") {
    const sorted = [...reps].sort(
      (a, b) => b.baseConversionRate - a.baseConversionRate
    );
    const chosen = sorted[0];
    return {
      rep: chosen,
      rationale: `Top closer (${chosen.baseConversionRate}% win rate)`,
      nextCursor: roundRobinCursor,
    };
  }

  const idx = Math.abs(roundRobinCursor) % reps.length;
  const chosen = reps[idx];
  return {
    rep: chosen,
    rationale: `Round-robin slot #${idx + 1} of ${reps.length}`,
    nextCursor: (idx + 1) % reps.length,
  };
}

export function renderTemplate(
  template: string,
  vars: {
    name: string;
    interest: string;
    city: string;
    rep: string;
    budget: string;
    company?: string;
  }
): string {
  const firstName = vars.name.split(" ")[0] || vars.name;
  return template
    .replaceAll("{{name}}", firstName)
    .replaceAll("{{fullName}}", vars.name)
    .replaceAll("{{interest}}", vars.interest)
    .replaceAll("{{city}}", vars.city)
    .replaceAll("{{rep}}", vars.rep)
    .replaceAll("{{budget}}", vars.budget)
    .replaceAll("{{company}}", vars.company ?? "Sentient Digital Interiors");
}

export function generateAiSuggestedReply(lead: Lead, repName: string): string {
  const firstName = lead.name.split(" ")[0];
  const repFirst = repName.split(" ")[0];

  switch (lead.stage) {
    case "New":
      return `Hi ${firstName}! I'm ${repFirst} from the ${lead.city} design studio. Thanks for reaching out about ${lead.interest}. Have you received possession of your home yet, and would Saturday 11 AM or 4 PM work for a quick 15-min layout chat?`;
    case "Contacted":
      return `Hi ${firstName}, following up on your ${lead.interest} brief (${formatINR(lead.budget)} range). If you can share your rough floorplan on WhatsApp here, I'll prepare 2 tailored finish palettes + an instant ballpark quote before we meet.`;
    case "Qualified":
      return `Hi ${firstName}! Good news — our senior designer has curated 3 finish options for your ${lead.interest} in ${lead.city}. Should I lock a complimentary 3D walkthrough call for tomorrow evening?`;
    case "Proposal Sent":
      return `Hi ${firstName}, hope you got a chance to check the ${formatINR(lead.dealValue)} proposal for your ${lead.interest}. Happy to tweak shutters, hardware (Hettich/Hafele), or payment milestones — which part would you like to review first?`;
    case "Negotiation":
      return `Hi ${firstName}, we can lock this quarter's 10-year warranty + free soft-close upgrade on your ${lead.interest} if we finalize by Friday. Want me to send the revised milestone sheet (${formatINR(lead.dealValue)})?`;
    case "Won":
      return `Welcome aboard, ${firstName}! 🎉 Our site-measurement engineer will call ahead of tomorrow's slot in ${lead.city}. Feel free to drop any inspiration photos right in this thread.`;
    case "Lost":
      return `Hi ${firstName}, totally understand the timing! Whenever you revisit ${lead.interest} later this year, just reply "START" here and we'll share refreshed finishes with zero pressure.`;
  }
}

const RANDOM_FIRST_NAMES = [
  "Aarav",
  "Meera",
  "Vikram",
  "Diya",
  "Siddharth",
  "Nandini",
  "Kabir",
  "Ishita",
  "Pranav",
  "Tanya",
  "Harsh",
  "Shruti",
];

const RANDOM_LAST_NAMES = [
  "Desai",
  "Iyer",
  "Kapoor",
  "Menon",
  "Joshi",
  "Reddy",
  "Chatterjee",
  "Malhotra",
  "Bhat",
  "Kulkarni",
];

const RANDOM_CITIES = [
  "Bengaluru",
  "Mumbai",
  "Pune",
  "Hyderabad",
  "Delhi NCR",
  "Chennai",
  "Jaipur",
  "Ahmedabad",
];

const RANDOM_NOTES = [
  "Received keys this month; looking for acrylic finish quote and site visit.",
  "Comparing 2 studios for turnkey handover before Diwali.",
  "Have floor plan PDF ready on WhatsApp, want island kitchen layout.",
  "Shifting in next month — urgent budget estimate needed.",
  "Exploring design ideas for later this year, comparing carpenter pricing.",
  "Referred by neighbour in Whitefield; keen on Hafele hardware.",
];

export function generateRandomLeadDraft(): {
  name: string;
  phoneRaw: string;
  email: string;
  city: string;
  source: LeadSource;
  interest: string;
  budget: number;
  intentNote: string;
} {
  const first =
    RANDOM_FIRST_NAMES[Math.floor(Math.random() * RANDOM_FIRST_NAMES.length)];
  const last =
    RANDOM_LAST_NAMES[Math.floor(Math.random() * RANDOM_LAST_NAMES.length)];
  const city = RANDOM_CITIES[Math.floor(Math.random() * RANDOM_CITIES.length)];
  const sources: LeadSource[] = [
    "Website Form",
    "WhatsApp",
    "Meta Ads",
    "Google Ads",
    "Referral",
    "Walk-in",
  ];
  const source = sources[Math.floor(Math.random() * sources.length)];
  const interest =
    INTEREST_OPTIONS[Math.floor(Math.random() * INTEREST_OPTIONS.length)];
  const budgets = [220000, 340000, 460000, 580000, 720000, 890000];
  const budget = budgets[Math.floor(Math.random() * budgets.length)];
  const tail = String(Math.floor(100 + Math.random() * 899));
  const prefix = ["98", "97", "96", "99", "91"][Math.floor(Math.random() * 5)];
  const intentNote =
    RANDOM_NOTES[Math.floor(Math.random() * RANDOM_NOTES.length)];

  return {
    name: `${first} ${last}`,
    phoneRaw: `+91 ${prefix}XXX XX${tail}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@example.in`,
    city,
    source,
    interest,
    budget,
    intentNote,
  };
}

export function buildLeadsCsv(leads: Lead[], reps: SalesRep[]): string {
  const repMap = new Map(reps.map((r) => [r.id, r.name]));
  const headers = [
    "Lead ID",
    "Name",
    "Phone (Masked)",
    "City",
    "Source",
    "Interest",
    "Budget (INR)",
    "Deal Value (INR)",
    "Score",
    "Band",
    "Stage",
    "Assigned Rep",
    "Response Time (s)",
    "Created At",
  ];

  const escape = (val: string | number) => {
    const str = String(val ?? "");
    return /[",\n]/.test(str) ? `"${str.replaceAll('"', '""')}"` : str;
  };

  const rows = leads.map((l) => [
    l.id,
    l.name,
    l.phoneMasked,
    l.city,
    l.source,
    l.interest,
    l.budget,
    l.dealValue,
    l.score,
    l.band,
    l.stage,
    repMap.get(l.assignedRepId) ?? "Unassigned",
    l.responseTimeSec,
    l.createdAt,
  ]);

  return [headers, ...rows].map((row) => row.map(escape).join(",")).join("\n");
}
