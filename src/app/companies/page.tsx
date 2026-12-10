"use client";

import { useState } from "react";
import { MessageCircle, CheckCircle2 } from "lucide-react";
import { LIVE_PROJECT_TRACKS } from "@/data/interests";
import { ACCENT_BG } from "@/lib/accents";
import { AUTHENTIC_LINKS } from "@/data/navigation";

const CITIES = [
"Delhi NCR",
"Mumbai",
"Bengaluru",
"Pune",
"Kolkata",
"Tier-2/3 Hubs",
];

export default function CompaniesPage() {
  const [selectedTrack, setSelectedTrack] = useState(LIVE_PROJECT_TRACKS[0].title);
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pb-16">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#FF8057] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
              For Brands &amp; Industry Partners
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              GOOD THINGS HAPPEN WHEN PEOPLE CONNECT.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Bridging academics and the real corporate world—our vetted pan-India cohorts of multidisciplinary student leaders execute structured on-ground assignments across 45+ Indian cities.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#collab-form"
                className="tactile-btn rounded-full bg-[#7554E8]  px-7 py-3.5 font-display text-sm font-bold uppercase text-white"
              >
                LET&apos;S COLLABORATE →
              </a>
              <a
                href="#tracks"
                className="tactile-btn rounded-full bg-white px-6 py-3.5 font-display text-sm font-bold text-[#24212D]"
              >
                Explore 6 Live Tracks
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="tactile-card-lg rounded-[28px] bg-[#E7DEFF] p-6 sm:p-7">
              <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-1 font-display text-xs font-bold">
                Pan-India Execution Footprint
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-[#24212D]">
                45+ Cities • Vetted Cohorts
              </h2>
              <p className="mt-2 text-sm text-[#24212D]/85">
                Trained student &amp; campus observers executing field audits, youth research, and campus activations.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {CITIES.map((city) => (
                  <span
                    key={city}
                    className="rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-1 font-display text-xs font-bold text-[#24212D]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Live Project Tracks */}
      <section id="tracks" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold uppercase text-[var(--text-primary)] sm:text-3xl">
          Live Project &amp; Collaboration Tracks
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LIVE_PROJECT_TRACKS.map((track) => (
            <article
              key={track.id}
              className={`tactile-card flex flex-col justify-between rounded-3xl p-6 ${ACCENT_BG[track.accent]}`}
            >
              <div>
                <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-0.5 font-display text-xs font-bold text-[#24212D]">
                  {track.badge}
                </span>
                <h3
                  className={`mt-4 font-display text-xl font-bold ${
                    track.accent === "purple" ? "text-white" : "text-[#24212D]"
                  }`}
                >
                  {track.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    track.accent === "purple" ? "text-white/90" : "text-[#24212D]/85"
                  }`}
                >
                  {track.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {track.deliverables.map((d) => (
                    <li
                      key={d}
                      className={`flex items-center gap-2 text-xs font-medium ${
                        track.accent === "purple" ? "text-white" : "text-[#24212D]"
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedTrack(track.title);
                  document.getElementById("collab-form")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="tactile-btn mt-6 w-full rounded-full bg-white px-4 py-2.5 font-display text-xs font-bold uppercase text-[#24212D]"
              >
                Select Track →
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Impacts & Brand */}
      <section id="impact" className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="tactile-card-lg rounded-[28px] bg-[var(--tile-sky-bg)] p-7 sm:p-9">
          <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-3.5 py-1 font-display text-xs font-bold uppercase">
            Impacts &amp; Brand
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold uppercase text-[var(--tile-sky-text)] sm:text-3xl">
            Pan-India Ecosystem Impact
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--tile-sky-muted)] sm:text-base">
            Verified community scale across disciplines—connecting students, working professionals, campuses, and corporate partners.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { stat: "6,000+", label: "Community Members Pan-India" },
              { stat: "45+", label: "Campus Chapters & Reach" },
              { stat: "13", label: "Active Community Initiatives" },
              { stat: "100% Free", label: "Student & Builder Access" },
            ].map((item) => (
              <div key={item.label} className="tactile-card rounded-2xl bg-white p-5">
                <p className="font-display text-3xl font-bold tabular-nums text-[#7554E8]">
                  {item.stat}
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wide text-[#24212D]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration Inquiry */}
      <section id="collab-form" className="mx-auto max-w-4xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="tactile-card-lg rounded-[28px] bg-[#FFF9F0] p-7 sm:p-10">
          <h2 className="font-display text-2xl font-bold uppercase text-[#24212D] sm:text-3xl">
            Let&apos;s Collaborate
          </h2>
          <p className="mt-2 text-sm text-[#605C6A]">
            Tell us which Live Project or Campus Activation track you&apos;re exploring.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company / Brand Name"
                aria-label="Company or Brand Name"
                className="tactile-card w-full rounded-2xl bg-white px-4 py-3 text-sm font-medium text-[#24212D] placeholder:text-[#605C6A] focus:outline-none"
              />
              <select
                value={selectedTrack}
                onChange={(e) => setSelectedTrack(e.target.value)}
                aria-label="Select Project Track"
                className="tactile-card w-full rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#24212D] focus:outline-none"
              >
                {LIVE_PROJECT_TRACKS.map((t) => (
                  <option key={t.id} value={t.title}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>

            {submitted && (
              <div className="tactile-card rounded-2xl bg-[#C9EF72] p-4 text-sm font-bold text-[#24212D]">
                Brief prepared for {company || "your team"} ({selectedTrack}). Reach out directly on WhatsApp below to kick off scoping with the InteractUp team!
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="tactile-btn rounded-full bg-[#7554E8]  px-6 py-3 font-display text-sm font-bold uppercase text-white"
              >
                Prepare Brief
              </button>
              <a
                href={AUTHENTIC_LINKS.whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#C9EF72] px-6 py-3 font-display text-sm font-bold text-[#24212D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Connect on WhatsApp</span>
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
