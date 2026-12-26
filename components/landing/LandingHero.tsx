"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/atoms/Button";

/**
 * Human, art-directed editorial hero inspired by Cereal, Aesop & Attio.
 * Features whisper-smooth scroll-linked depth on the sunlit interior plate
 * and one quiet anchored lead record.
 */
export function LandingHero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section ref={heroRef} className="relative bg-canvas pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left typographic column */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted"
            >
              Sentient Digital — Growth &amp; Revenue
            </motion.p>

            <h1 className="mt-5 font-display text-[clamp(2.75rem,5.4vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-ink">
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Every lead answered.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  initial={{ y: "108%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.78, delay: 0.19, ease: [0.22, 1, 0.36, 1] }}
                  className="block font-serif italic font-normal text-primary text-[1.1em] tracking-[-0.01em]"
                >
                  In 60 seconds.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-[460px] text-[16px] leading-[1.65] text-ink-soft"
            >
              Capture inquiries from web forms, WhatsApp, and ads. Score intent
              transparently, route to the right advisor, and send a thoughtful
              first reply before buyers move on.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              <Link href="/capture">
                <Button variant="dark" size="lg">
                  Try the live demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a
                href="#product"
                className="group inline-flex items-center gap-1.5 border-b border-ink/30 pb-1 text-[14px] font-medium text-ink transition-colors hover:border-primary hover:text-primary"
              >
                See how it works
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </motion.div>

            {/* Restrained typographic hairline proof strip */}
            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.4 }}
              className="mt-14 grid grid-cols-3 gap-6 border-t border-border pt-7 max-w-[470px]"
            >
              <div>
                <dt className="text-[11px] font-medium text-muted">
                  First response
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] tabular text-ink">
                  &lt;60s
                </dd>
              </div>
              <div className="border-l border-border pl-6">
                <dt className="text-[11px] font-medium text-muted">
                  Qualified lift
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] tabular text-ink">
                  3.1×
                </dd>
              </div>
              <div className="border-l border-border pl-6">
                <dt className="text-[11px] font-medium text-muted">
                  Conversion
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] tabular text-teal">
                  +38%
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Right art-directed architectural photography plate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[12px] border border-border bg-surface-tint shadow-[var(--shadow-warm-md)]">
              <div className="aspect-[4/4.2] w-full overflow-hidden">
                <motion.img
                  style={{ y: photoY, scale: photoScale }}
                  src="/images/hero-kitchen.jpg"
                  alt="Sunlit luxury modular kitchen with fluted oak cabinetry, travertine island, and terracotta vessel"
                  className="h-full w-full object-cover object-center will-change-transform"
                />
              </div>

              {/* Single quiet anchored product record — authentic, un-gimmicky */}
              <div className="border-t border-border bg-surface px-5 py-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Indiranagar · Referral
                  </p>
                  <p className="mt-0.5 text-[14px] font-semibold text-ink">
                    Ananya Rao — Island Kitchen · ₹7,40,000
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 rounded-[6px] bg-teal-soft px-2.5 py-1 text-[11px] font-semibold text-teal">
                    <Check className="h-3 w-3" />
                    Replied in 16s
                  </span>
                  <span className="font-display text-sm font-bold tabular text-primary">
                    94 / 100
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-2.5 flex justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              <span>Live demo vertical: Home Interiors</span>
              <span>Zero login · browser persisted</span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
