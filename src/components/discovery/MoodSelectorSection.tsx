"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { MOOD_EXPERIENCES } from "@/data/interests";
import { ACCENT_BG } from "@/lib/accents";

export function MoodSelectorSection() {
  return (
    <section
      id="explore"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#E7DEFF] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
            Pick Your Vibe
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            SO, WHAT ARE YOU
            <br />
            IN THE MOOD FOR?
          </h2>
        </div>
        <p className="max-w-md text-sm text-[var(--text-secondary)] sm:text-base">
          Whether you want to meet new friends, step on stage, or build a real project—there&apos;s a table waiting for you.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {MOOD_EXPERIENCES.map((mood) => (
          <Link
            key={mood.id}
            href={mood.href}
            className={`tactile-card tactile-card-interactive group flex flex-col justify-between rounded-3xl p-6 ${ACCENT_BG[mood.accent]}`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-1 font-display text-xs font-bold text-[#24212D]">
                  {mood.sticker}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--outline-color)] bg-white text-[#24212D] transition-transform group-hover:rotate-12">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="relative mt-5 h-32 w-full overflow-hidden rounded-2xl border-2 border-[var(--outline-color)] bg-[#FFF9F0]">
                <Image
                  src={mood.image}
                  alt={mood.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <h3 className="mt-5 font-display text-xl font-bold uppercase text-[#24212D]">
                {mood.title}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-[#24212D]">
                {mood.subtitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#24212D]/85 dark:text-[#16141C]/85">
                {mood.detail}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
              <span>Jump In</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
