"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUp } from "lucide-react";
import { Button } from "@/components/atoms/Button";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SUITES = [
  { name: "Growth & Revenue", active: true },
  { name: "Document Processing", active: false },
  { name: "Finance & Reconciliation", active: false },
  { name: "Customer Support AI", active: false },
  { name: "Operations & Workflow", active: false },
  { name: "People & Hiring", active: false },
];

const APP_LINKS = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Live Capture", href: "/capture" },
  { label: "Leads Inbox", href: "/leads" },
  { label: "Sales Pipeline", href: "/pipeline" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "Automations", href: "/automations" },
  { label: "Settings", href: "/settings" },
];

const WORD_ONE = "Sentient".split("");
const WORD_TWO = "Digital".split("");

/**
 * Modern editorial footer featuring:
 * - Animated geometric SVG brand monogram (stroke draw on scroll)
 * - Masked baseline character-by-character GSAP wordmark reveal
 * - Continuous scroll-linked horizontal/vertical parallax drift
 * - Tactile per-letter spring lift on hover
 * - Clean Swiss link directory & smooth back-to-top trigger
 */
export function LandingFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const wordShiftX = useTransform(scrollYProgress, [0, 1], [-18, 0]);
  const wordTwoShiftX = useTransform(scrollYProgress, [0, 1], [18, 0]);

  useEffect(() => {
    const el = wordmarkRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      el.querySelectorAll<HTMLElement>("[data-char]").forEach((node) => {
        node.style.transform = "translateY(0%)";
        node.style.opacity = "1";
      });
      return;
    }

    const ctx = gsap.context(() => {
      const chars = el.querySelectorAll<HTMLElement>("[data-char]");
      gsap.fromTo(
        chars,
        { yPercent: 118, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.042,
          ease: "power4.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        el.querySelectorAll<HTMLElement>("[data-rule]"),
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-border bg-surface-tint pt-20 pb-8 sm:pt-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Top CTA strip */}
        <div className="flex flex-col items-start justify-between gap-8 pb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.45 }}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
            >
              Ready to test it live
            </motion.p>
            <div className="overflow-hidden mt-3">
              <motion.h2
                initial={{ y: "100%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-[46px] leading-[1.06]"
              >
                Walk a lead from click to won in under a minute.
              </motion.h2>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Link href="/capture">
              <Button variant="dark" size="lg">
                Start capture demo
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="secondary" size="lg">
                Open dashboard
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Hairline directory */}
        <div className="grid grid-cols-1 gap-10 border-t border-border-strong py-12 md:grid-cols-12">
          {/* Animated monogram + statement */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              {/* Stroke-drawn architectural SD monogram */}
              <svg
                viewBox="0 0 44 44"
                className="h-11 w-11 shrink-0 text-ink"
                fill="none"
                aria-hidden="true"
              >
                <motion.rect
                  x="2"
                  y="2"
                  width="40"
                  height="40"
                  rx="8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M14 28c1.4 1.6 3.2 2.4 5.2 2.4 2.8 0 4.8-1.4 4.8-3.6 0-2-1.5-3.1-4.5-3.9-2.8-.7-4.5-1.8-4.5-4 0-2.5 2-4.2 5-4.2 2 0 3.7.7 4.9 2"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.circle
                  cx="31"
                  cy="29"
                  r="2.4"
                  className="fill-primary"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ type: "spring", stiffness: 360, damping: 20, delay: 0.65 }}
                />
              </svg>
              <div>
                <p className="font-display text-sm font-semibold tracking-[-0.02em] text-ink">
                  Sentient Digital
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Growth &amp; Revenue Suite
                </p>
              </div>
            </div>

            <p className="max-w-sm text-[13px] leading-relaxed text-ink-soft">
              Interactive product demo for AI lead capture, scoring, routing, and
              WhatsApp follow-ups. Everything persists in local browser storage with
              zero real messages dispatched.
            </p>

            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("sd-open-cmd"))}
              className="inline-flex items-center gap-2 rounded-[7px] border border-border-strong bg-surface px-3 py-1.5 text-[11.5px] text-ink-soft transition-colors hover:border-ink/40 hover:text-ink cursor-pointer"
            >
              <span>Open command palette</span>
              <kbd className="rounded bg-surface-tint px-1.5 py-0.5 font-mono text-[10px] text-muted">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Workspace links */}
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Workspace
            </p>
            <ul className="mt-4 space-y-2 text-[13px]">
              {APP_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-ink-soft transition-colors hover:text-ink"
                  >
                    <span className="h-px w-0 bg-primary transition-all duration-200 group-hover:w-3" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Six SD Suites */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Six Sentient Digital Suites
            </p>
            <ul className="mt-4 space-y-2 text-[13px]">
              {SUITES.map((s) => (
                <li key={s.name} className="flex items-center justify-between">
                  {s.active ? (
                    <Link
                      href="/dashboard"
                      className="font-semibold text-primary hover:underline"
                    >
                      {s.name}
                    </Link>
                  ) : (
                    <span className="text-muted">{s.name}</span>
                  )}
                  {s.active && (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-teal">
                      Active demo
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Monumental Scroll-Animated Typography Logo Wordmark */}
        <div
          ref={wordmarkRef}
          className="relative pt-8 pb-6"
          aria-label="Sentient Digital"
        >
          <div
            data-rule
            aria-hidden="true"
            className="h-px w-full origin-left bg-border-strong mb-6 sm:mb-8"
          />

          <div className="flex flex-col items-center justify-center sm:flex-row sm:items-baseline sm:justify-between gap-2 sm:gap-4 select-none overflow-hidden">
            {/* Word 1: Sentient (bold grotesque kinetic mask reveal) */}
            <motion.div
              style={{ x: wordShiftX }}
              className="flex items-baseline will-change-transform"
            >
              {WORD_ONE.map((char, idx) => (
                <span
                  key={`w1-${idx}`}
                  className="inline-block overflow-hidden pb-[0.06em]"
                >
                  <motion.span
                    data-char
                    whileHover={{ y: -10 }}
                    transition={{ type: "spring", stiffness: 360, damping: 20 }}
                    className="inline-block font-display text-[clamp(3.1rem,9.8vw,8.6rem)] font-bold leading-[0.88] tracking-[-0.055em] text-ink cursor-default hover:text-primary transition-colors duration-200"
                  >
                    {char}
                  </motion.span>
                </span>
              ))}
            </motion.div>

            {/* Word 2: Digital (flowing italic serif reveal) */}
            <motion.div
              style={{ x: wordTwoShiftX }}
              className="flex items-baseline will-change-transform"
            >
              {WORD_TWO.map((char, idx) => (
                <span
                  key={`w2-${idx}`}
                  className="inline-block overflow-hidden pb-[0.08em] pr-[0.015em]"
                >
                  <motion.span
                    data-char
                    whileHover={{ y: -10 }}
                    transition={{ type: "spring", stiffness: 360, damping: 20 }}
                    className="inline-block font-serif italic text-[clamp(3.4rem,10.6vw,9.4rem)] font-normal leading-[0.86] tracking-[-0.015em] text-primary cursor-default hover:text-ink transition-colors duration-200"
                  >
                    {char}
                  </motion.span>
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom baseline bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border-strong/70 pt-5 text-[11.5px] text-muted">
          <span>© 2026 Sentient Digital · Growth &amp; Revenue Solutions</span>
          <div className="flex items-center gap-6">
            <span className="hidden sm:inline">
              Phone numbers masked · Zero backend · Local storage
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink transition-colors hover:text-primary cursor-pointer"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
