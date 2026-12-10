"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Dices, ArrowRight, RefreshCw } from "lucide-react";
import { INITIATIVES } from "@/data/initiatives";
import { EVENTS } from "@/data/events";
import { INTEREST_OPTIONS, ICEBREAKER_PROMPTS } from "@/data/interests";
import { ACCENT_BG } from "@/lib/accents";
import { AccentColor } from "@/types";

interface SurpriseResult {
  kind: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  accent: AccentColor;
}

const SURPRISE_POOL: SurpriseResult[] = [
  ...INITIATIVES.map((i) => ({
    kind: "Initiative",
    title: i.name,
    description: i.description,
    href: `/initiatives/${i.slug}`,
    cta: `Explore ${i.name}`,
    accent: i.accent,
  })),
  ...EVENTS.map((e) => ({
    kind: "Event Format",
    title: e.title,
    description: e.description,
    href: e.ctaHref.startsWith("http") ? "/events" : e.ctaHref,
    cta: "See Event Details",
    accent: e.accent,
  })),
  ...INTEREST_OPTIONS.map((int) => ({
    kind: "Interest Circle",
    title: `${int.label} Enthusiasts`,
    description: `Connect with peers across India who love ${int.label} and build projects or conversations around it.`,
    href: "/find-your-circle",
    cta: "Match This Interest",
    accent: int.accent,
  })),
];

export function SurpriseMeSection() {
  const [surpriseIdx, setSurpriseIdx] = useState(10); // Theatre Group default
  const [isRolling, setIsRolling] = useState(false);
  const [iceIdx, setIceIdx] = useState(0);

  const rollSurprise = () => {
    setIsRolling(true);
    setTimeout(() => {
      const next = Math.floor(Math.random() * SURPRISE_POOL.length);
      setSurpriseIdx(next);
      setIsRolling(false);
    }, 280);
  };

  const nextIcebreaker = () => {
    setIceIdx((prev) => (prev + 1) % ICEBREAKER_PROMPTS.length);
  };

  const current = SURPRISE_POOL[surpriseIdx];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Surprise Me Randomizer */}
        <div className="tactile-card-lg flex flex-col justify-between rounded-[28px] bg-[#FF8057] p-7  sm:p-9 lg:col-span-7">
          <div>
            <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-white px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
              Random Discovery
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-[#24212D] sm:text-4xl">
              CAN&apos;T DECIDE WHERE TO START?
            </h2>
            <p className="mt-2 text-sm font-medium text-[#24212D]/85 dark:text-[#16141C]/85 sm:text-base">
              Hit the dice to uncover a random initiative, event format, or interest circle.
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.title + surpriseIdx}
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="tactile-card mt-6 rounded-2xl bg-[#FFF9F0] p-5"
              >
                <span
                  className={`inline-block rounded-full border-2 border-[var(--outline-color)] px-3 py-0.5 font-display text-xs font-bold ${ACCENT_BG[current.accent]}`}
                >
                  {current.kind}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#24212D]">
                  {current.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#605C6A]">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={rollSurprise}
              disabled={isRolling}
              className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#7554E8]  px-6 py-3 font-display text-sm font-bold uppercase text-white"
            >
              <Dices
                className={`h-4 w-4 ${isRolling ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>SURPRISE ME!</span>
            </button>

            <Link
              href={current.href}
              className="tactile-btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-display text-sm font-bold text-[#24212D]"
            >
              <span>{current.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Icebreaker Conversation Starter Generator */}
        <div className="tactile-card-lg flex flex-col justify-between rounded-[28px] bg-[#C9EF72] p-7  sm:p-9 lg:col-span-5">
          <div>
            <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-white px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
              Icebreaker Generator
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold uppercase leading-tight text-[#24212D] sm:text-3xl">
              SKIP THE AWKWARD SMALL TALK.
            </h3>

            <div className="tactile-card mt-6 rounded-2xl bg-white p-5">
              <p className="font-display text-lg font-bold leading-snug text-[#24212D] sm:text-xl">
                &ldquo;{ICEBREAKER_PROMPTS[iceIdx]}&rdquo;
              </p>
            </div>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={nextIcebreaker}
              className="tactile-btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#7554E8]  px-6 py-3 font-display text-sm font-bold uppercase text-white"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Generate Another Question</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
