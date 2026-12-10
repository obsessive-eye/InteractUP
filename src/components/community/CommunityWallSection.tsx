"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Expand, X, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_MOMENTS } from "@/data/interests";
import { ACCENT_BG } from "@/lib/accents";

export function CommunityWallSection() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowRight")
        setSelectedIdx((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_MOMENTS.length
        );
      if (e.key === "ArrowLeft")
        setSelectedIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_MOMENTS.length) % GALLERY_MOMENTS.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIdx]);

  const activeMoment = selectedIdx !== null ? GALLERY_MOMENTS[selectedIdx] : null;

  return (
    <section
      id="community"
      className="border-y-2 border-[var(--outline-color)] bg-[var(--bg-secondary)] px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#FFC6D9] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
              Community Wall
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              STRANGERS TODAY.
              <br />
              STORIES TOMORROW.
            </h2>
          </div>
          <Link
            href="/community"
            className="tactile-btn inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 font-display text-sm font-bold text-[#24212D]"
          >
            Explore Community Hub →
          </Link>
        </div>

        {/* Asymmetrical Polaroid Collage */}
        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_MOMENTS.map((moment, idx) => (
            <button
              key={moment.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`tactile-card tactile-card-interactive group relative flex flex-col rounded-3xl bg-white p-3.5 text-left ${
                moment.tilt
              } ${idx === 1 || idx === 4 ? "lg:translate-y-4" : ""}`}
            >
              <div className="relative h-56 w-full overflow-hidden rounded-2xl border-2 border-[var(--outline-color)] sm:h-64">
                <Image
                  src={moment.image}
                  alt={moment.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--outline-color)] bg-white/95 text-[#24212D] shadow-[2px_2px_0_var(--offset-shadow-color)]"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-3.5 flex items-start justify-between gap-2 px-1">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#24212D]">
                    {moment.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#605C6A]">{moment.caption}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full border-2 border-[var(--outline-color)] px-2.5 py-0.5 font-display text-xs font-bold ${ACCENT_BG[moment.accent]}`}
                >
                  {moment.tag}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeMoment && selectedIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeMoment.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#24212D]/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="tactile-card-lg relative w-full max-w-3xl rounded-3xl bg-[#FFF9F0] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-4">
              <span
                className={`rounded-full border-2 border-[var(--outline-color)] px-3 py-1 font-display text-xs font-bold ${ACCENT_BG[activeMoment.accent]}`}
              >
                {activeMoment.tag}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close lightbox"
                className="tactile-btn flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#24212D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative h-72 w-full overflow-hidden rounded-2xl border-2 border-[var(--outline-color)] sm:h-[420px]">
              <Image
                src={activeMoment.image}
                alt={activeMoment.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-xl font-bold text-[#24212D]">
                  {activeMoment.title}
                </h3>
                <p className="mt-1 text-sm text-[#605C6A]">{activeMoment.caption}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setSelectedIdx(
                      (selectedIdx - 1 + GALLERY_MOMENTS.length) %
                        GALLERY_MOMENTS.length
                    )
                  }
                  className="tactile-btn flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#24212D]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    setSelectedIdx((selectedIdx + 1) % GALLERY_MOMENTS.length)
                  }
                  className="tactile-btn flex h-10 w-10 items-center justify-center rounded-full bg-[#C9EF72] text-[#24212D]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
