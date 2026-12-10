"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { RotateCcw, Check, ArrowRight } from "lucide-react";
import { INTEREST_OPTIONS } from "@/data/interests";
import { INITIATIVES } from "@/data/initiatives";
import { ACCENT_BG } from "@/lib/accents";
import { usePlayground } from "@/components/shared/PlaygroundContext";

export function FindYourCircleWidget() {
  const [selected, setSelected] = useState<string[]>([]);
  const { unlockBadge } = usePlayground();

  const toggleInterest = (id: string) => {
    unlockBadge("circle-builder");
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetSelection = () => {
    setSelected([]);
  };

  const matchedInitiatives = useMemo(() => {
    if (selected.length === 0) {
      return INITIATIVES.map((init) => ({ init, score: 0 }));
    }
    return INITIATIVES.map((init) => {
      const overlap = init.matchingInterests.filter((i) =>
        selected.includes(i)
      ).length;
      return { init, score: overlap };
    })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [selected]);

  return (
    <section
      id="circles"
      className="border-y-2 border-[var(--outline-color)] bg-[var(--bg-soft-lime)] px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-white px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
              Interactive Circle Matcher
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              YOUR KIND OF PEOPLE
              <br />
              ARE OUT THERE.
            </h2>
          </div>

          <button
            type="button"
            onClick={resetSelection}
            className="tactile-btn inline-flex items-center gap-2 self-start rounded-full bg-white px-4 py-2 font-display text-xs font-bold uppercase text-[#24212D] sm:text-sm"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset Selection
          </button>
        </div>

        {/* Multi-select Interest Pill Cloud */}
        <div className="tactile-card mt-8 rounded-3xl bg-[#FFF9F0] p-6 sm:p-8">
          <p className="font-display text-sm font-bold uppercase tracking-wider text-[#605C6A]">
            Tap what makes you tick ({selected.length} selected):
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {INTEREST_OPTIONS.map((interest) => {
              const isSelected = selected.includes(interest.id);
              return (
                <button
                  key={interest.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => toggleInterest(interest.id)}
                  className={`tactile-chip inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-display text-sm font-bold ${
                    isSelected
                      ? "bg-[#7554E8]  text-white"
                      : "bg-white text-[#24212D] hover:bg-[#F6F0E7]"
                  }`}
                >
                  {isSelected && <Check className="h-4 w-4" aria-hidden="true" />}
                  <span>{interest.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recommended Initiatives */}
        <div className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              {selected.length === 0
                ? "All Available InteractUp Circles"
                : "Matching InteractUp Circles"}
            </h3>
            <span className="rounded-full border-2 border-[var(--outline-color)] bg-white px-3.5 py-1 font-display text-xs font-bold tabular-nums text-[#24212D]">
              {matchedInitiatives.length}{" "}
              {matchedInitiatives.length === 1 ? "Circle" : "Circles"}
            </span>
          </div>

          {matchedInitiatives.length === 0 ? (
            <div className="tactile-card mt-6 flex flex-col items-center justify-center rounded-3xl bg-[#FFF9F0] p-8 text-center sm:p-12">
              <p className="font-display text-lg font-bold text-[#24212D] sm:text-xl">
                No circles found for these interests. Try exploring other interests!
              </p>
              <button
                type="button"
                onClick={resetSelection}
                className="tactile-btn mt-5 inline-flex items-center gap-2 rounded-full bg-[#7554E8] px-5 py-2.5 font-display text-sm font-bold text-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {matchedInitiatives.map(({ init, score }) => (
                <Link
                  key={init.slug}
                  href={`/initiatives/${init.slug}`}
                  className="tactile-card tactile-card-interactive group flex flex-col justify-between rounded-3xl bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border-2 border-[var(--outline-color)] px-3 py-0.5 font-display text-xs font-bold ${ACCENT_BG[init.accent]}`}
                      >
                        {init.shortTag}
                      </span>
                      {score > 0 && (
                        <span className="rounded-full border border-[var(--outline-color)] bg-[#C9EF72] px-2.5 py-0.5 font-display text-xs font-bold tabular-nums text-[#24212D]">
                          {score} {score === 1 ? "match" : "matches"}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-4 font-display text-xl font-bold text-[#24212D]">
                      {init.name}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#605C6A]">
                      {init.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 font-display text-sm font-bold text-[#7554E8]">
                    <span>Join Circle</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
