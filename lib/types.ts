export type LeadStage =
  | "New"
  | "Contacted"
  | "Qualified"
  | "Proposal Sent"
  | "Negotiation"
  | "Won"
  | "Lost";

export type LeadSource =
  | "Website Form"
  | "WhatsApp"
  | "Meta Ads"
  | "Google Ads"
  | "Walk-in"
  | "Referral";

export type ScoreBand = "Hot" | "Warm" | "Cold";

export type AssignStrategy = "round-robin" | "least-loaded" | "top-performer";

export interface ScoreReason {
  label: string;
  points: number;
  category: "budget" | "city" | "intent" | "source" | "completeness";
}

export interface LeadMessage {
  id: string;
  sender: "lead" | "ai" | "rep";
  text: string;
  timestamp: string;
  status?: "sent" | "delivered" | "read";
}

export interface ActivityItem {
  id: string;
  type:
    | "captured"
    | "scored"
    | "assigned"
    | "whatsapp"
    | "stage"
    | "note"
    | "followup"
    | "automation";
  title: string;
  detail: string;
  timestamp: string;
  actor: "AI Engine" | "System" | string;
}

export interface LeadNote {
  id: string;
  text: string;
  author: string;
  createdAt: string;
}

export interface Lead {
  id: string;
  name: string;
  phoneMasked: string;
  email: string;
  city: string;
  source: LeadSource;
  interest: string;
  budget: number; // INR
  dealValue: number; // INR
  score: number; // 0..100
  band: ScoreBand;
  scoreReasons: ScoreReason[];
  stage: LeadStage;
  assignedRepId: string;
  createdAt: string;
  lastActivityAt: string;
  nextFollowUpAt?: string;
  responseTimeSec: number;
  lostReason?: string;
  intentNote: string;
  messages: LeadMessage[];
  activities: ActivityItem[];
  notes: LeadNote[];
}

export interface SalesRep {
  id: string;
  name: string;
  role: string;
  initials: string;
  cityFocus: string;
  capacity: number;
  baseConversionRate: number; // %
  avgResponseSec: number;
  accentTone: "orange" | "teal" | "amber" | "clay";
}

export interface Campaign {
  id: string;
  name: string;
  channel: "Meta Lead Ads" | "Google Search" | "WhatsApp Broadcast" | "Referral";
  status: "Active" | "Paused";
  spend: number; // INR
  leads: number;
  qualified: number;
  wonRevenue: number; // INR
  createdAt: string;
}

export interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  action: string;
  enabled: boolean;
  runsCount: number;
  lastRunAt: string;
  template: string;
  channel: "WhatsApp" | "Slack/Alert" | "CRM Workflow" | "Email/Drip";
  delayLabel: string;
}

export interface ScoringWeights {
  budget: number; // 0.5 .. 2.0 multiplier
  intent: number;
  source: number;
  city: number;
}

export interface SettingsState {
  companyName: string;
  vertical: string;
  businessHoursStart: string;
  businessHoursEnd: string;
  assignStrategy: AssignStrategy;
  roundRobinCursor: number;
  scoringWeights: ScoringWeights;
  servedCities: string[];
  targetTicketMin: number;
  targetTicketMax: number;
}

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: "success" | "info" | "warning" | "error";
  actionLabel?: string;
  onAction?: () => void;
}

export const LEAD_STAGES: LeadStage[] = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal Sent",
  "Negotiation",
  "Won",
  "Lost",
];

export const LEAD_SOURCES: LeadSource[] = [
  "Website Form",
  "WhatsApp",
  "Meta Ads",
  "Google Ads",
  "Walk-in",
  "Referral",
];

export const INTEREST_OPTIONS = [
  "Modular Kitchen (L-Shape)",
  "Modular Kitchen (Island)",
  "Full 3BHK Interiors",
  "Full 2BHK Interiors",
  "Master Wardrobe & Dressing",
  "Living & Dining Redesign",
  "Turnkey Villa Interiors",
  "Home Office Studio",
] as const;

export const LOST_REASONS = [
  "Budget below minimum ticket",
  "Timeline pushed > 6 months",
  "Chose local carpenter",
  "No response after 3 follow-ups",
  "Property possession delayed",
] as const;
