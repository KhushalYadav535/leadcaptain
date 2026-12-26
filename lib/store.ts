"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  ActivityItem,
  AssignStrategy,
  AutomationRule,
  Campaign,
  Lead,
  LeadSource,
  LeadStage,
  SalesRep,
  ScoringWeights,
  SettingsState,
  ToastItem,
} from "./types";
import {
  SEED_AUTOMATIONS,
  SEED_CAMPAIGNS,
  SEED_LEADS,
  SEED_REPS,
  SEED_SETTINGS,
} from "./seed";
import {
  computeLeadScore,
  maskIndianPhone,
  renderTemplate,
  selectAssignedRep,
} from "./leads";
import { STORAGE_KEY } from "./tokens";
import { formatINR, uid } from "./utils";

export interface CaptureLeadInput {
  name: string;
  phoneRaw: string;
  email: string;
  city: string;
  source: LeadSource;
  interest: string;
  budget: number;
  intentNote: string;
}

export interface CaptureResult {
  lead: Lead;
  rep: SalesRep;
  assignmentRationale: string;
  whatsappPreview: string;
  scheduledFollowUps: string[];
  triggeredRules: string[];
}

interface DemoState {
  leads: Lead[];
  reps: SalesRep[];
  campaigns: Campaign[];
  automations: AutomationRule[];
  settings: SettingsState;
  toasts: ToastItem[];
  hasHydrated: boolean;

  setHasHydrated: (v: boolean) => void;
  pushToast: (toast: Omit<ToastItem, "id">) => void;
  dismissToast: (id: string) => void;

  // Lead operations
  captureLead: (input: CaptureLeadInput) => CaptureResult;
  moveLeadStage: (
    leadId: string,
    stage: LeadStage,
    lostReason?: string,
    skipUndo?: boolean
  ) => void;
  assignLead: (leadId: string, repId: string) => void;
  bulkAssignLeads: (leadIds: string[], repId: string) => void;
  addMessage: (leadId: string, sender: "rep" | "ai" | "lead", text: string) => void;
  addNote: (leadId: string, text: string) => void;
  scheduleFollowUp: (leadId: string, isoDateTime: string) => void;
  updateDealValue: (leadId: string, value: number) => void;

  // Campaign operations
  toggleCampaignStatus: (id: string) => void;
  createCampaign: (input: {
    name: string;
    channel: Campaign["channel"];
    spend: number;
  }) => void;
  updateCampaignSpend: (id: string, spend: number) => void;

  // Automation operations
  toggleAutomation: (id: string) => void;
  updateAutomationTemplate: (id: string, template: string) => void;
  testAutomation: (id: string) => void;

  // Settings
  updateCompanyName: (name: string) => void;
  updateScoringWeights: (weights: Partial<ScoringWeights>) => void;
  updateAssignStrategy: (strategy: AssignStrategy) => void;
  updateBusinessHours: (start: string, end: string) => void;
  resetDemoData: () => void;
}

const cloneSeed = () => ({
  leads: structuredClone(SEED_LEADS),
  reps: structuredClone(SEED_REPS),
  campaigns: structuredClone(SEED_CAMPAIGNS),
  automations: structuredClone(SEED_AUTOMATIONS),
  settings: structuredClone(SEED_SETTINGS),
});

export const useDemoStore = create<DemoState>()(
  persist(
    (set, get) => ({
      ...cloneSeed(),
      toasts: [],
      hasHydrated: false,

      setHasHydrated: (v) => set({ hasHydrated: v }),

      pushToast: (toast) => {
        const id = uid("toast");
        set((s) => ({ toasts: [...s.toasts.slice(-3), { ...toast, id }] }));
        if (typeof window !== "undefined") {
          window.setTimeout(() => {
            get().dismissToast(id);
          }, 4200);
        }
      },

      dismissToast: (id) =>
        set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

      captureLead: (input) => {
        const state = get();
        const now = new Date().toISOString();
        const { score, band, reasons } = computeLeadScore(
          {
            budget: input.budget,
            city: input.city,
            source: input.source,
            interest: input.interest,
            intentNote: input.intentNote,
            email: input.email,
          },
          state.settings
        );

        const { rep, rationale, nextCursor } = selectAssignedRep(
          state.settings.assignStrategy,
          state.reps,
          state.leads,
          state.settings.roundRobinCursor
        );

        const instantWaRule = state.automations.find(
          (a) => a.id === "auto-wa-instant"
        );
        const followUpRule = state.automations.find(
          (a) => a.id === "auto-followup-cadence"
        );
        const hotRule = state.automations.find((a) => a.id === "auto-hot-alert");
        const coldRule = state.automations.find(
          (a) => a.id === "auto-cold-nurture"
        );

        const vars = {
          name: input.name,
          interest: input.interest,
          city: input.city,
          rep: rep.name,
          budget: formatINR(input.budget),
          company: state.settings.companyName,
        };

        const whatsappPreview = instantWaRule?.enabled
          ? renderTemplate(instantWaRule.template, vars)
          : "";

        const triggeredRules: string[] = [];
        const activities: ActivityItem[] = [
          {
            id: uid("act"),
            type: "captured",
            title: `Lead captured via ${input.source}`,
            detail: `${input.city} · ${input.interest} · Budget ${formatINR(input.budget)}`,
            timestamp: now,
            actor: "System",
          },
          {
            id: uid("act"),
            type: "scored",
            title: `AI scored ${score}/100 (${band})`,
            detail: reasons
              .slice(0, 3)
              .map((r) => `${r.category} +${r.points}`)
              .join(" · "),
            timestamp: now,
            actor: "AI Engine",
          },
          {
            id: uid("act"),
            type: "assigned",
            title: `Auto-assigned to ${rep.name}`,
            detail: rationale,
            timestamp: now,
            actor: "AI Engine",
          },
        ];

        const responseTimeSec = instantWaRule?.enabled
          ? Math.floor(14 + Math.random() * 19)
          : 0;

        if (instantWaRule?.enabled && whatsappPreview) {
          triggeredRules.push(instantWaRule.id);
          activities.push({
            id: uid("act"),
            type: "whatsapp",
            title: `Instant WhatsApp sent in ${responseTimeSec}s`,
            detail: `Personalized template sent to ${maskIndianPhone(input.phoneRaw)}`,
            timestamp: now,
            actor: "AI Engine",
          });
        }

        if (band === "Hot" && hotRule?.enabled) {
          triggeredRules.push(hotRule.id);
          activities.push({
            id: uid("act"),
            type: "automation",
            title: `Hot-lead alert pinged ${rep.name}`,
            detail: "Priority SLA < 5 mins activated",
            timestamp: now,
            actor: "AI Engine",
          });
        }

        if (band === "Cold" && coldRule?.enabled) {
          triggeredRules.push(coldRule.id);
          activities.push({
            id: uid("act"),
            type: "automation",
            title: "Enrolled in Cold-Lead Nurture Drip",
            detail: "Bi-weekly cost planner emails queued",
            timestamp: now,
            actor: "AI Engine",
          });
        }

        const scheduledFollowUps: string[] = [];
        if (followUpRule?.enabled) {
          triggeredRules.push(followUpRule.id);
          scheduledFollowUps.push("Day 1 nudge", "Day 3 case study", "Day 7 call reminder");
          activities.push({
            id: uid("act"),
            type: "followup",
            title: "Day 1 / 3 / 7 follow-ups scheduled",
            detail: "Auto-cancels immediately once lead replies",
            timestamp: now,
            actor: "AI Engine",
          });
        }

        const numericId = 2042 + state.leads.length;
        const lead: Lead = {
          id: `LD-${numericId}`,
          name: input.name.trim(),
          phoneMasked: maskIndianPhone(input.phoneRaw),
          email: input.email.trim() || `${input.name.toLowerCase().replace(/\s+/g, ".")}@example.in`,
          city: input.city.trim(),
          source: input.source,
          interest: input.interest,
          budget: input.budget,
          dealValue: Math.round(input.budget * 1.04),
          score,
          band,
          scoreReasons: reasons,
          stage: "New",
          assignedRepId: rep.id,
          createdAt: now,
          lastActivityAt: now,
          nextFollowUpAt: followUpRule?.enabled
            ? new Date(Date.now() + 24 * 3_600_000).toISOString()
            : undefined,
          responseTimeSec,
          intentNote: input.intentNote.trim(),
          messages: [
            {
              id: uid("msg"),
              sender: "lead",
              text:
                input.intentNote.trim() ||
                `Hi, looking for ${input.interest} in ${input.city}. Budget around ${formatINR(input.budget)}.`,
              timestamp: now,
            },
            ...(instantWaRule?.enabled && whatsappPreview
              ? [
                  {
                    id: uid("msg"),
                    sender: "ai" as const,
                    text: whatsappPreview,
                    timestamp: now,
                    status: "delivered" as const,
                  },
                ]
              : []),
          ],
          activities,
          notes: [],
        };

        set((s) => ({
          leads: [lead, ...s.leads],
          settings: {
            ...s.settings,
            roundRobinCursor: nextCursor,
          },
          automations: s.automations.map((a) =>
            triggeredRules.includes(a.id)
              ? { ...a, runsCount: a.runsCount + 1, lastRunAt: now }
              : a
          ),
        }));

        return {
          lead,
          rep,
          assignmentRationale: rationale,
          whatsappPreview,
          scheduledFollowUps,
          triggeredRules,
        };
      },

      moveLeadStage: (leadId, stage, lostReason, skipUndo) => {
        const now = new Date().toISOString();
        const lead = get().leads.find((l) => l.id === leadId);
        if (!lead || lead.stage === stage) return;
        const prevStage = lead.stage;
        const prevLostReason = lead.lostReason;

        const wonRule = get().automations.find((a) => a.id === "auto-won-handoff");
        const shouldRunWon = stage === "Won" && wonRule?.enabled;

        set((s) => ({
          leads: s.leads.map((l) => {
            if (l.id !== leadId) return l;
            const acts: ActivityItem[] = [
              {
                id: uid("act"),
                type: "stage",
                title: `Moved to ${stage}`,
                detail:
                  stage === "Lost" && lostReason
                    ? `Reason: ${lostReason}`
                    : `From ${l.stage} · Value ${formatINR(l.dealValue)}`,
                timestamp: now,
                actor: "You (Demo)",
              },
            ];
            if (shouldRunWon) {
              acts.unshift({
                id: uid("act"),
                type: "automation",
                title: "Won → Onboarding Handoff fired",
                detail: "Welcome WhatsApp & site-measurement ticket queued",
                timestamp: now,
                actor: "AI Engine",
              });
            }
            return {
              ...l,
              stage,
              lostReason: stage === "Lost" ? lostReason : undefined,
              lastActivityAt: now,
              activities: [...acts, ...l.activities],
            };
          }),
          automations: shouldRunWon
            ? s.automations.map((a) =>
                a.id === "auto-won-handoff"
                  ? { ...a, runsCount: a.runsCount + 1, lastRunAt: now }
                  : a
              )
            : s.automations,
        }));

        get().pushToast({
          title:
            stage === "Won"
              ? `Deal won — ${lead.name}`
              : `${lead.name} moved to ${stage}`,
          description:
            stage === "Won"
              ? `${formatINR(lead.dealValue)} added to won revenue`
              : stage === "Lost" && lostReason
              ? lostReason
              : `Previously in ${prevStage}`,
          variant: stage === "Won" ? "success" : stage === "Lost" ? "warning" : "info",
          actionLabel: skipUndo ? undefined : "Undo",
          onAction: skipUndo
            ? undefined
            : () => {
                get().moveLeadStage(leadId, prevStage, prevLostReason, true);
              },
        });
      },

      assignLead: (leadId, repId) => {
        const rep = get().reps.find((r) => r.id === repId);
        if (!rep) return;
        const now = new Date().toISOString();
        set((s) => ({
          leads: s.leads.map((l) =>
            l.id === leadId
              ? {
                  ...l,
                  assignedRepId: repId,
                  lastActivityAt: now,
                  activities: [
                    {
                      id: uid("act"),
                      type: "assigned",
                      title: `Reassigned to ${rep.name}`,
                      detail: "Manual assignment override",
                      timestamp: now,
                      actor: "You (Demo)",
                    },
                    ...l.activities,
                  ],
                }
              : l
          ),
        }));
        get().pushToast({
          title: `Assigned to ${rep.name}`,
          variant: "info",
        });
      },

      bulkAssignLeads: (leadIds, repId) => {
        const rep = get().reps.find((r) => r.id === repId);
        if (!rep || leadIds.length === 0) return;
        const now = new Date().toISOString();
        const idSet = new Set(leadIds);
        set((s) => ({
          leads: s.leads.map((l) =>
            idSet.has(l.id)
              ? {
                  ...l,
                  assignedRepId: repId,
                  lastActivityAt: now,
                  activities: [
                    {
                      id: uid("act"),
                      type: "assigned",
                      title: `Bulk assigned to ${rep.name}`,
                      detail: `${leadIds.length} leads updated together`,
                      timestamp: now,
                      actor: "You (Demo)",
                    },
                    ...l.activities,
                  ],
                }
              : l
          ),
        }));
        get().pushToast({
          title: `${leadIds.length} leads assigned to ${rep.name}`,
          variant: "success",
        });
      },

      addMessage: (leadId, sender, text) => {
        const trimmed = text.trim();
        if (!trimmed) return;
        const now = new Date().toISOString();
        set((s) => ({
          leads: s.leads.map((l) =>
            l.id === leadId
              ? {
                  ...l,
                  lastActivityAt: now,
                  messages: [
                    ...l.messages,
                    {
                      id: uid("msg"),
                      sender,
                      text: trimmed,
                      timestamp: now,
                      status: sender === "lead" ? undefined : "delivered",
                    },
                  ],
                  activities: [
                    {
                      id: uid("act"),
                      type: "whatsapp",
                      title:
                        sender === "rep"
                          ? "WhatsApp reply sent"
                          : sender === "ai"
                          ? "AI WhatsApp follow-up sent"
                          : "Inbound WhatsApp reply",
                      detail: trimmed.slice(0, 72) + (trimmed.length > 72 ? "…" : ""),
                      timestamp: now,
                      actor:
                        sender === "rep"
                          ? "You (Demo)"
                          : sender === "ai"
                          ? "AI Engine"
                          : l.name,
                    },
                    ...l.activities,
                  ],
                }
              : l
          ),
        }));
      },

      addNote: (leadId, text) => {
        const trimmed = text.trim();
        if (!trimmed) return;
        const now = new Date().toISOString();
        set((s) => ({
          leads: s.leads.map((l) =>
            l.id === leadId
              ? {
                  ...l,
                  lastActivityAt: now,
                  notes: [
                    { id: uid("note"), text: trimmed, author: "You (Demo)", createdAt: now },
                    ...l.notes,
                  ],
                  activities: [
                    {
                      id: uid("act"),
                      type: "note",
                      title: "Internal note added",
                      detail: trimmed.slice(0, 80),
                      timestamp: now,
                      actor: "You (Demo)",
                    },
                    ...l.activities,
                  ],
                }
              : l
          ),
        }));
        get().pushToast({ title: "Note saved", variant: "success" });
      },

      scheduleFollowUp: (leadId, isoDateTime) => {
        const now = new Date().toISOString();
        set((s) => ({
          leads: s.leads.map((l) =>
            l.id === leadId
              ? {
                  ...l,
                  nextFollowUpAt: isoDateTime,
                  lastActivityAt: now,
                  activities: [
                    {
                      id: uid("act"),
                      type: "followup",
                      title: "Follow-up scheduled",
                      detail: new Date(isoDateTime).toLocaleString("en-IN", {
                        day: "numeric",
                        month: "short",
                        hour: "numeric",
                        minute: "2-digit",
                      }),
                      timestamp: now,
                      actor: "You (Demo)",
                    },
                    ...l.activities,
                  ],
                }
              : l
          ),
        }));
        get().pushToast({
          title: "Follow-up scheduled",
          description: "Visible in timeline and dashboard queue",
          variant: "success",
        });
      },

      updateDealValue: (leadId, value) => {
        const safe = Math.max(0, Math.round(value));
        const now = new Date().toISOString();
        set((s) => ({
          leads: s.leads.map((l) =>
            l.id === leadId
              ? {
                  ...l,
                  dealValue: safe,
                  lastActivityAt: now,
                  activities: [
                    {
                      id: uid("act"),
                      type: "note",
                      title: `Deal value updated to ${formatINR(safe)}`,
                      detail: `Previous: ${formatINR(l.dealValue)}`,
                      timestamp: now,
                      actor: "You (Demo)",
                    },
                    ...l.activities,
                  ],
                }
              : l
          ),
        }));
        get().pushToast({
          title: "Deal value updated",
          description: formatINR(safe),
          variant: "info",
        });
      },

      toggleCampaignStatus: (id) => {
        const target = get().campaigns.find((c) => c.id === id);
        if (!target) return;
        const nextStatus = target.status === "Active" ? "Paused" : "Active";
        set((s) => ({
          campaigns: s.campaigns.map((c) =>
            c.id === id ? { ...c, status: nextStatus } : c
          ),
        }));
        get().pushToast({
          title: `${target.name} ${nextStatus.toLowerCase()}`,
          variant: nextStatus === "Active" ? "success" : "warning",
        });
      },

      createCampaign: (input) => {
        const camp: Campaign = {
          id: uid("camp"),
          name: input.name.trim(),
          channel: input.channel,
          status: "Active",
          spend: Math.max(5000, Math.round(input.spend)),
          leads: 0,
          qualified: 0,
          wonRevenue: 0,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ campaigns: [camp, ...s.campaigns] }));
        get().pushToast({
          title: "Campaign launched",
          description: camp.name,
          variant: "success",
        });
      },

      updateCampaignSpend: (id, spend) => {
        set((s) => ({
          campaigns: s.campaigns.map((c) =>
            c.id === id ? { ...c, spend: Math.max(0, Math.round(spend)) } : c
          ),
        }));
        get().pushToast({ title: "Campaign budget saved", variant: "success" });
      },

      toggleAutomation: (id) => {
        const target = get().automations.find((a) => a.id === id);
        if (!target) return;
        const next = !target.enabled;
        set((s) => ({
          automations: s.automations.map((a) =>
            a.id === id ? { ...a, enabled: next } : a
          ),
        }));
        get().pushToast({
          title: `${target.name} ${next ? "enabled" : "paused"}`,
          description: next
            ? "Active for all new incoming leads"
            : "Paused during next lead capture",
          variant: next ? "success" : "warning",
        });
      },

      updateAutomationTemplate: (id, template) => {
        set((s) => ({
          automations: s.automations.map((a) =>
            a.id === id ? { ...a, template } : a
          ),
        }));
        get().pushToast({
          title: "Template updated",
          description: "Will be used in live capture simulations",
          variant: "success",
        });
      },

      testAutomation: (id) => {
        const rule = get().automations.find((a) => a.id === id);
        const latestLead = get().leads[0];
        if (!rule) return;
        const now = new Date().toISOString();
        set((s) => ({
          automations: s.automations.map((a) =>
            a.id === id
              ? { ...a, runsCount: a.runsCount + 1, lastRunAt: now }
              : a
          ),
          leads: latestLead
            ? s.leads.map((l) =>
                l.id === latestLead.id
                  ? {
                      ...l,
                      activities: [
                        {
                          id: uid("act"),
                          type: "automation",
                          title: `Test run: ${rule.name}`,
                          detail: `Simulated ${rule.channel} workflow cleanly`,
                          timestamp: now,
                          actor: "AI Engine",
                        },
                        ...l.activities,
                      ],
                    }
                  : l
              )
            : s.leads,
        }));
        get().pushToast({
          title: `Test run succeeded`,
          description: `${rule.name} fired on ${latestLead?.name ?? "sample lead"}`,
          variant: "success",
        });
      },

      updateCompanyName: (companyName) => {
        set((s) => ({ settings: { ...s.settings, companyName } }));
      },

      updateScoringWeights: (weights) => {
        set((s) => ({
          settings: {
            ...s.settings,
            scoringWeights: { ...s.settings.scoringWeights, ...weights },
          },
        }));
      },

      updateAssignStrategy: (assignStrategy) => {
        set((s) => ({ settings: { ...s.settings, assignStrategy } }));
        get().pushToast({
          title: "Assignment strategy updated",
          description: `New leads will use ${assignStrategy.replace("-", " ")}`,
          variant: "info",
        });
      },

      updateBusinessHours: (businessHoursStart, businessHoursEnd) => {
        set((s) => ({
          settings: { ...s.settings, businessHoursStart, businessHoursEnd },
        }));
      },

      resetDemoData: () => {
        set({ ...cloneSeed() });
        get().pushToast({
          title: "Demo data restored",
          description: "14 leads, 4 campaigns, and 5 automations reset to seed",
          variant: "info",
        });
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        leads: s.leads,
        reps: s.reps,
        campaigns: s.campaigns,
        automations: s.automations,
        settings: s.settings,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
