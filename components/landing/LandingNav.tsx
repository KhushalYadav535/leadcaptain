"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#playground", label: "Simulator" },
  { href: "#product", label: "Product" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#modules", label: "Modules" },
  { href: "#faq", label: "FAQ" },
];

/**
 * Calm Swiss-editorial top navigation inspired by Attio, Linear & Aesop.
 * Clean single-pixel bottom rule on scroll — zero capsule-inside-capsule noise.
 */
export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-canvas/92 backdrop-blur-md"
          : "border-b border-transparent bg-canvas/0"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-ink font-display text-[11px] font-bold tracking-tight text-canvas transition-colors group-hover:bg-primary">
            SD
          </span>
          <span className="font-display text-[14.5px] font-semibold tracking-[-0.02em] text-ink">
            Sentient Digital
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("sd-open-cmd"))}
            className="hidden lg:inline-flex items-center gap-2 rounded-[8px] border border-border-strong bg-surface/80 px-2.5 py-1.5 text-[11.5px] text-muted transition-colors hover:border-ink/30 hover:text-ink cursor-pointer"
          >
            <span>Quick jump</span>
            <kbd className="rounded-[4px] border border-border bg-surface-tint px-1 py-0.5 font-mono text-[9.5px]">
              ⌘K
            </kbd>
          </button>
          <Link href="/dashboard">
            <Button variant="dark" size="sm">
              Launch Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
