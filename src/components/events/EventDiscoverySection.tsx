"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EVENTS } from "@/data/events";
import { ACCENT_BG } from "@/lib/accents";

const CATEGORIES = [
"All",
"Meetups",
"Workshops",
"Hackathons",
"Competitions",
"Public Speaking",
"Networking",
] as const;

export function EventDiscoverySection({ showHeader = true }: { showHeader?: boolean }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered =
    selectedCategory === "All"
      ? EVENTS
      : EVENTS.filter((ev) => ev.category === selectedCategory);

  return (
    <section
      id="events"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      {showHeader && (
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#8CDDF5] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
              Live &amp; Weekly Formats
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              THERE&apos;S ALWAYS
              <br />
              SOMETHING HAPPENING.
            </h2>
          </div>
          <Link
            href="/events"
            className="tactile-btn inline-flex items-center gap-2 self-start rounded-full bg-[#7554E8]  px-5 py-2.5 font-display text-sm font-bold text-white"
          >
            View All Events →
          </Link>
        </div>
      )}

      {/* Category Pills */}
      <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Event categories">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`tactile-chip rounded-full px-4 py-2 font-display text-xs font-bold sm:text-sm ${
                active
                  ? "bg-[#7554E8]  text-white"
                  : "bg-white text-[#24212D] hover:bg-[#F6F0E7]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Event Cards Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((ev) => {
          const isExternal = ev.ctaHref.startsWith("http");
          return (
            <article
              key={ev.id}
              className={`tactile-card tactile-card-interactive flex flex-col justify-between rounded-3xl p-6 ${ACCENT_BG[ev.accent]}`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-0.5 font-display text-xs font-bold text-[#24212D]">
                    {ev.category}
                  </span>
                  <span className="rounded-full border border-[var(--outline-color)] bg-[#FFF9F0] px-2.5 py-0.5 font-display text-[11px] font-bold text-[#24212D]">
                    {ev.isSampleSchedule ? "Sample Format" : "Active Slots"}
                  </span>
                </div>

                <h3
                  className={`mt-4 font-display text-xl font-bold leading-snug ${
                    ev.accent === "purple" ? "text-white" : "text-[#24212D]"
                  }`}
                >
                  {ev.title}
                </h3>

                <div
                  className={`mt-3 space-y-1 text-xs font-medium ${
                    ev.accent === "purple" ? "text-white/90" : "text-[#24212D]/85"
                  }`}
                >
                  <p>{ev.dateLabel}</p>
                  <p>{ev.location}</p>
                </div>

                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    ev.accent === "purple" ? "text-white/90" : "text-[#24212D]/85"
                  }`}
                >
                  {ev.description}
                </p>
              </div>

              <div className="mt-6 pt-2">
                {isExternal ? (
                  <a
                    href={ev.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 font-display text-sm font-bold text-[#24212D]"
                  >
                    <span>{ev.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={ev.ctaHref}
                    className="tactile-btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 font-display text-sm font-bold text-[#24212D]"
                  >
                    <span>{ev.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
