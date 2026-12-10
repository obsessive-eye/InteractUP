"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { INITIATIVES } from "@/data/initiatives";
import { ACCENT_BG } from "@/lib/accents";

const UNIVERSE_TABS = [
  "All 13",
  "Speaking & Arts",
  "Careers & Tech",
  "Founders & Projects",
  "Wellness & Global",
] as const;

export function UniverseShowcaseSection() {
  const [activeTab, setActiveTab] = useState<string>("All 13");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const visibleInitiatives =
    activeTab === "All 13"
      ? INITIATIVES
      : INITIATIVES.filter((item) => item.category === activeTab);

  return (
    <section
      id="universe"
      className="bg-[#FFF9F0] px-4 py-16 text-[#24212D] dark:border-y-2 dark:border-[var(--outline-color)] dark:bg-[#1D1A26] dark:text-[#FFF9F0] sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full border-2 border-[#24212D] bg-[#7554E8] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-white dark:border-[#FFF9F0] dark:bg-[#7554E8] dark:text-[#FFF9F0]">
              13 Authentic Initiatives
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-[#24212D] dark:text-white sm:text-4xl lg:text-5xl">
              THERE&apos;S MORE TO EXPLORE.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#605C6A] dark:text-[#E7E2D9] sm:text-base">
              Hover or tap any initiative to preview its motion reel and dive into the community pathway that fits your curiosity.
            </p>
          </div>
          <Link
            href="/initiatives"
            className="tactile-btn inline-flex items-center gap-2 self-start rounded-full bg-[#C9EF72] px-5 py-2.5 font-display text-sm font-bold text-[#24212D] dark:border-[var(--outline-color)] dark:bg-[#C9EF72] dark:text-[#16141C]"
          >
            Full Universe Index →
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Initiative categories">
          {UNIVERSE_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full border-2 px-4 py-2 font-display text-xs font-bold transition-colors sm:text-sm ${active
                  ? "border-[#24212D] bg-[#C9EF72] text-[#24212D] shadow-[2.5px_2.5px_0_#24212D] dark:border-[var(--outline-color)] dark:bg-[#C9EF72] dark:text-[#16141C] dark:shadow-none"
                  : "border-[#24212D] bg-white text-[#24212D] hover:bg-[#E7DEFF] dark:border-[#8E7DB8] dark:bg-[#2B2440] dark:text-[#FFF9F0] dark:hover:border-[#C7F36B] dark:hover:bg-[#2B2440]"
                  }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Non-repetitive Editorial Bento Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleInitiatives.map((init, idx) => {
            const isFeatured = activeTab === "All 13" && (idx === 0 || idx === 7);
            const isHovered = hoveredSlug === init.slug;

            return (
              <article
                key={init.slug}
                onMouseEnter={() => setHoveredSlug(init.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                className={`group flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#24212D] bg-white shadow-[4px_4px_0_#24212D] transition-transform duration-200 hover:-translate-y-1 dark:border-[var(--outline-color)] dark:bg-[#24212D] dark:shadow-[4px_4px_0_var(--offset-shadow-color)] dark:hover:border-[var(--outline-color)] ${isFeatured ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
              >
                <div className={`grid h-full ${isFeatured ? "md:grid-cols-2" : ""}`}>
                  <div
                    className={`relative overflow-hidden border-b-2 border-[#24212D] bg-[#F6F0E7] dark:border-[#FFF9F0]/20 dark:bg-[#1B1822] ${isFeatured
                      ? "h-56 md:h-full md:border-b-0 md:border-r-2"
                      : "h-48"
                      }`}
                  >
                    <Image
                      src={init.image}
                      alt={init.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={`h-full w-full object-cover object-center transition-opacity duration-300 ${isHovered ? "opacity-0" : "opacity-100"
                        }`}
                    />
                    {isHovered && (
                      <video
                        src={init.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full object-cover object-center"
                      />
                    )}
                    <span
                      className={`absolute left-3 top-3 rounded-full border-2 border-[var(--outline-color)] px-3 py-0.5 font-display text-xs font-bold ${ACCENT_BG[init.accent]}`}
                    >
                      {init.shortTag}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--outline-color)] bg-white/90 text-[#24212D]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </span>
                  </div>

                  <div className="flex flex-col justify-between p-6">
                    <div>
                      <span className="font-display text-xs font-bold uppercase tracking-wider text-[#7554E8] dark:text-[#8CDDF5]">
                        {init.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-2xl font-bold text-[#24212D] dark:text-white">
                        {init.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#605C6A] dark:text-[#E7E2D9]">
                        {init.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                      <span className="text-xs font-semibold text-[#4A6B11] dark:font-medium dark:text-[#C9EF72]">
                        {init.format}
                      </span>
                      <Link
                        href={`/initiatives/${init.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--outline-color)] bg-[#FFF9F0] px-4 py-2 font-display text-xs font-bold text-[#24212D] transition-colors hover:bg-[#C9EF72] dark:border-[var(--outline-color)] dark:bg-[#363340] dark:text-[#FFF9F0] dark:hover:bg-[#7554E8] dark:hover:text-[#FFF9F0]"
                      >
                        <span>Learn more</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
