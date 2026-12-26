"use client";

import { useMemo, useState } from "react";
import { AlignJustify, Download, Rows3, UserCheck, Users } from "lucide-react";
import { useDemoStore } from "@/lib/store";
import { LEAD_SOURCES, LEAD_STAGES, type LeadStage, type ScoreBand } from "@/lib/types";
import { buildLeadsCsv } from "@/lib/leads";
import { SearchBar } from "@/components/molecules/SearchBar";
import { FilterBar } from "@/components/molecules/FilterBar";
import { LeadRow } from "@/components/molecules/LeadRow";
import { LeadQuickDrawer } from "@/components/organisms/LeadQuickDrawer";
import { EmptyState } from "@/components/molecules/EmptyState";
import { Select } from "@/components/atoms/Select";
import { Button } from "@/components/atoms/Button";
import { Chip } from "@/components/atoms/Chip";

export function LeadsTable() {
  const leads = useDemoStore((s) => s.leads);
  const reps = useDemoStore((s) => s.reps);
  const moveLeadStage = useDemoStore((s) => s.moveLeadStage);
  const bulkAssignLeads = useDemoStore((s) => s.bulkAssignLeads);
  const pushToast = useDemoStore((s) => s.pushToast);

  const [query, setQuery] = useState("");
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [bandFilter, setBandFilter] = useState<ScoreBand | "all">("all");
  const [repFilter, setRepFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"newest" | "score" | "value">("newest");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkRepId, setBulkRepId] = useState<string>(reps[0]?.id ?? "");
  const [compact, setCompact] = useState(false);
  const [peekId, setPeekId] = useState<string | null>(null);

  const repMap = useMemo(() => new Map(reps.map((r) => [r.id, r])), [reps]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads
      .filter((l) => {
        if (stageFilter !== "all" && l.stage !== stageFilter) return false;
        if (sourceFilter !== "all" && l.source !== sourceFilter) return false;
        if (bandFilter !== "all" && l.band !== bandFilter) return false;
        if (repFilter !== "all" && l.assignedRepId !== repFilter) return false;
        if (q) {
          const hay = `${l.name} ${l.city} ${l.interest} ${l.id} ${l.source}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "score") return b.score - a.score;
        if (sortBy === "value") return b.dealValue - a.dealValue;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [leads, query, stageFilter, sourceFilter, bandFilter, repFilter, sortBy]);

  const allSelected =
    filtered.length > 0 && filtered.every((l) => selectedIds.includes(l.id));

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((l) => l.id));
    }
  };

  const toggleOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleBulkAssign = () => {
    if (!bulkRepId || selectedIds.length === 0) return;
    bulkAssignLeads(selectedIds, bulkRepId);
    setSelectedIds([]);
  };

  const handleExportCsv = () => {
    const csv = buildLeadsCsv(filtered, reps);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `sd-growth-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    pushToast({
      title: `Exported ${filtered.length} leads to CSV`,
      variant: "success",
    });
  };

  const handleClear = () => {
    setQuery("");
    setStageFilter("all");
    setSourceFilter("all");
    setBandFilter("all");
    setRepFilter("all");
  };

  return (
    <div className="space-y-4">
      <FilterBar className="justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-2.5 min-w-[240px]">
          <SearchBar
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onClear={() => setQuery("")}
            placeholder="Search name, city, interest…"
            className="w-full sm:w-64"
          />
          <Select
            aria-label="Filter by stage"
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="w-36"
          >
            <option value="all">All stages</option>
            {LEAD_STAGES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </Select>
          <Select
            aria-label="Filter by source"
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="w-36"
          >
            <option value="all">All sources</option>
            {LEAD_SOURCES.map((src) => (
              <option key={src} value={src}>
                {src}
              </option>
            ))}
          </Select>
          <Select
            aria-label="Filter by rep"
            value={repFilter}
            onChange={(e) => setRepFilter(e.target.value)}
            className="w-36"
          >
            <option value="all">All reps</option>
            {reps.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </Select>
          <Select
            aria-label="Sort leads"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "newest" | "score" | "value")}
            className="w-36"
          >
            <option value="newest">Sort: Newest</option>
            <option value="score">Sort: Highest score</option>
            <option value="value">Sort: Deal value</option>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-[8px] border border-border-strong bg-surface-elevated p-0.5">
            <button
              type="button"
              onClick={() => setCompact(false)}
              aria-label="Comfortable density"
              title="Comfortable rows"
              className={`rounded-[6px] p-1.5 cursor-pointer transition-colors ${!compact ? "bg-surface text-ink shadow-[var(--shadow-warm-sm)]" : "text-muted hover:text-ink"}`}
            >
              <Rows3 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setCompact(true)}
              aria-label="Compact density"
              title="Compact rows"
              className={`rounded-[6px] p-1.5 cursor-pointer transition-colors ${compact ? "bg-surface text-ink shadow-[var(--shadow-warm-sm)]" : "text-muted hover:text-ink"}`}
            >
              <AlignJustify className="h-3.5 w-3.5" />
            </button>
          </div>
          <Button variant="secondary" size="sm" onClick={handleExportCsv}>
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
        </div>
      </FilterBar>

      {/* Score band quick chips + bulk bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(["all", "Hot", "Warm", "Cold"] as const).map((band) => (
            <Chip
              key={band}
              active={bandFilter === band}
              tone={band === "Hot" ? "orange" : "default"}
              onClick={() => setBandFilter(band)}
            >
              {band === "all" ? `All (${leads.length})` : band}
            </Chip>
          ))}
        </div>

        {selectedIds.length > 0 && (
          <div className="flex items-center gap-2 rounded-[12px] border border-primary/30 bg-surface-tint px-3 py-1.5">
            <span className="text-xs font-semibold text-ink tabular">
              {selectedIds.length} selected
            </span>
            <Select
              aria-label="Select rep for bulk assignment"
              value={bulkRepId}
              onChange={(e) => setBulkRepId(e.target.value)}
              className="h-8 w-36 text-xs"
            >
              {reps.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </Select>
            <Button size="sm" onClick={handleBulkAssign}>
              <UserCheck className="h-3.5 w-3.5" />
              Assign
            </Button>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Users className="h-5 w-5" />}
          title="No matching leads"
          description="Try clearing your active search or stage filters to see all captured leads."
          action={
            <Button variant="secondary" size="sm" onClick={handleClear}>
              Clear all filters
            </Button>
          }
        />
      ) : (
        <div className="overflow-hidden rounded-[16px] border border-border bg-surface shadow-[var(--shadow-warm-sm)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-surface-elevated text-[11px] font-semibold uppercase tracking-wider text-muted">
                  <th className="py-3 pl-4 pr-2 w-10">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={toggleAll}
                      aria-label="Select all visible leads"
                      className="h-4 w-4 rounded border-border-strong accent-primary cursor-pointer"
                    />
                  </th>
                  <th className="py-3 px-3">Lead</th>
                  <th className="py-3 px-3 hidden md:table-cell">Source</th>
                  <th className="py-3 px-3 hidden lg:table-cell">Interest</th>
                  <th className="py-3 px-3">AI Score</th>
                  <th className="py-3 px-3">Value</th>
                  <th className="py-3 px-3">Stage</th>
                  <th className="py-3 px-3 hidden xl:table-cell">Rep</th>
                  <th className="py-3 px-3 hidden sm:table-cell">Updated</th>
                  <th className="py-3 pl-2 pr-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead) => (
                  <LeadRow
                    key={lead.id}
                    lead={lead}
                    rep={repMap.get(lead.assignedRepId)}
                    selected={selectedIds.includes(lead.id)}
                    compact={compact}
                    onToggleSelect={() => toggleOne(lead.id)}
                    onMoveStage={(st: LeadStage) => moveLeadStage(lead.id, st)}
                    onQuickPeek={() => setPeekId(lead.id)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <LeadQuickDrawer leadId={peekId} onClose={() => setPeekId(null)} />
    </div>
  );
}
