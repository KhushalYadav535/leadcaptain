"use client";

import Link from "next/link";
import { Menu, Plus, Search } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { useDemoStore } from "@/lib/store";

export function TopBar({ onOpenMobile }: { onOpenMobile: () => void }) {
  const companyName = useDemoStore((s) => s.settings.companyName);

  const openCommandPalette = () => {
    window.dispatchEvent(new Event("sd-open-cmd"));
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-border bg-canvas/94 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Open navigation menu"
          className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-border-strong bg-surface text-ink lg:hidden cursor-pointer"
        >
          <Menu className="h-4 w-4" />
        </button>
        <div className="min-w-0">
          <p className="truncate text-[13.5px] font-semibold text-ink font-display tracking-[-0.015em]">
            {companyName}
          </p>
          <p className="hidden text-[11px] text-muted sm:block">
            Local demo workspace · auto-saved in browser
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        {/* Global Cmd+K trigger button */}
        <button
          type="button"
          onClick={openCommandPalette}
          className="hidden sm:flex h-9 items-center gap-3 rounded-[8px] border border-border-strong bg-surface px-3 text-[12px] text-muted shadow-[var(--shadow-warm-sm)] transition-colors hover:border-ink/30 hover:text-ink cursor-pointer"
        >
          <Search className="h-3.5 w-3.5" />
          <span>Search or jump…</span>
          <kbd className="rounded-[4px] border border-border bg-surface-tint px-1.5 py-0.5 font-mono text-[10px] text-muted">
            ⌘K
          </kbd>
        </button>

        <Link href="/capture">
          <Button variant="dark" size="sm">
            <Plus className="h-3.5 w-3.5" />
            New Lead
          </Button>
        </Link>
      </div>
    </header>
  );
}
