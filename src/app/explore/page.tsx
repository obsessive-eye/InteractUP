"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { INITIATIVES } from "@/data/initiatives";
import { LIVE_PROJECT_TRACKS } from "@/data/interests";
import { ACCENT_BG } from "@/lib/accents";
import { SurpriseMeSection } from "@/components/discovery/SurpriseMeSection";

const MOOD_FILTERS = [
"All",
"Meet People",
"Build Projects",
"Speak & Debate",
"Wellness & Friends",
"Creative Arts",
] as const;

export default function ExplorePage() {
  const [query, setQuery] = useState("");
  const [mood, setMood] = useState<string>("All");

  const filteredInitiatives = useMemo(() => {
    return INITIATIVES.filter((item) => {
      const matchesQuery =
        query.trim() === "" ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        item.shortTag.toLowerCase().includes(query.toLowerCase());

      if (!matchesQuery) return false;
      if (mood === "All") return true;
      if (mood === "Meet People")
        return ["connect-circle", "core-student-community", "interactup-professionals"].includes(item.slug);
      if (mood === "Build Projects")
        return ["blueprint-syndicate", "startup-group", "live-projects", "mind-nutrients"].includes(item.slug);
      if (mood === "Speak & Debate")
        return ["fluency", "inspire-talk", "core-student-community"].includes(item.slug);
      if (mood === "Wellness & Friends")
        return ["connect-circle", "interactup-social", "interactup-international"].includes(item.slug);
      if (mood === "Creative Arts")
        return ["theatre-group", "linkedin-personal-branding", "blueprint-syndicate"].includes(item.slug);
      return true;
    });
  }, [query, mood]);

  return (
    <div className="pb-12">
      {/* Hero & Search Controls */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
          Explore The Playground
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
          EXPLORE THE PLAYGROUND.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)] sm:text-lg">
          Search across 13 student &amp; builder initiatives, pan-India live project tracks, and weekly circles.
        </p>

        {/* Tactile Search Bar */}
        <div className="mt-7 flex flex-col gap-4 md:flex-row md:items-center">
          <div className="tactile-card flex flex-1 items-center gap-3 rounded-full bg-white px-5 py-3">
            <Search className="h-5 w-5 text-[#605C6A]" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search initiatives, skills, AI, theatre, audits..."
              aria-label="Search initiatives and activities"
              className="w-full bg-transparent text-sm font-medium text-[#24212D] placeholder:text-[#605C6A] focus:outline-none sm:text-base"
            />
          </div>
          <Link
            href="/find-your-circle"
            className="tactile-btn inline-flex items-center justify-center gap-2 rounded-full bg-[#7554E8]  px-6 py-3.5 font-display text-sm font-bold text-white"
          >
            Match By Interests →
          </Link>
        </div>

        {/* Mood Filter Chips */}
        <div className="mt-5 flex flex-wrap gap-2.5">
          {MOOD_FILTERS.map((item) => {
            const active = mood === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setMood(item)}
                className={`tactile-chip rounded-full px-4 py-2 font-display text-xs font-bold sm:text-sm ${
                  active ? "bg-[#C9EF72] text-[#24212D]" : "bg-white text-[#24212D]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </section>

      {/* Discovery Bento Grid */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            Curated Pathways ({filteredInitiatives.length})
          </h2>
          <Link
            href="/initiatives"
            className="font-display text-sm font-bold text-[#7554E8] hover:underline"
          >
            View All 13 Initiatives →
          </Link>
        </div>

        {filteredInitiatives.length === 0 ? (
          <div className="tactile-card mt-6 rounded-3xl bg-white p-8 text-center">
            <p className="font-display text-lg font-bold text-[#24212D]">
              No matching initiatives found for &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setMood("All");
              }}
              className="tactile-btn mt-4 rounded-full bg-[#C9EF72] px-5 py-2 font-display text-sm font-bold text-[#24212D]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredInitiatives.map((init) => (
              <Link
                key={init.slug}
                href={`/initiatives/${init.slug}`}
                className="tactile-card tactile-card-interactive group flex flex-col justify-between rounded-3xl bg-white p-6"
              >
                <div>
                  <span
                    className={`inline-block rounded-full border-2 border-[var(--outline-color)] px-3 py-0.5 font-display text-xs font-bold ${ACCENT_BG[init.accent]}`}
                  >
                    {init.shortTag}
                  </span>
                  <h3 className="mt-3.5 font-display text-xl font-bold text-[#24212D]">
                    {init.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#605C6A]">
                    {init.description}
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-1.5 font-display text-sm font-bold text-[#7554E8]">
                  <span>Open Pathway</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Live Project Tracks Strip */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="tactile-card-lg rounded-[28px] bg-[var(--tile-sky-bg)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-1 font-display text-xs font-bold uppercase">
                Pan-India Execution
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[var(--tile-sky-text)] sm:text-3xl">
                Live Project Tracks
              </h2>
            </div>
            <Link
              href="/companies"
              className="tactile-btn self-start rounded-full bg-[#7554E8]  px-5 py-2.5 font-display text-sm font-bold text-white"
            >
              Partner With Us →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LIVE_PROJECT_TRACKS.slice(0, 3).map((track) => (
              <div
                key={track.id}
                className="tactile-card rounded-2xl bg-white p-5"
              >
                <span className="rounded-full border border-[var(--outline-color)] bg-[#EBF9C3] px-2.5 py-0.5 font-display text-[11px] font-bold text-[#24212D]">
                  {track.badge}
                </span>
                <h3 className="mt-2.5 font-display text-lg font-bold text-[#24212D]">
                  {track.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#605C6A] sm:text-sm">
                  {track.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Surprise Me & Icebreaker */}
      <SurpriseMeSection />
    </div>
  );
}
