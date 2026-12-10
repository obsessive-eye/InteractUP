"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Lightbulb,
  Target,
  Landmark,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { AUTHENTIC_LINKS } from "@/data/navigation";

const PILLARS = [
  {
    title: "Pedagogy & Competencies",
    desc: "Structured experiential learning frameworks designed to bridge classroom theory with practical execution.",
    icon: BookOpen,
    bg: "bg-[#C9EF72]",
  },
  {
    title: "Workshops & Assessment",
    desc: "Hands-on skill workshops, real-time peer evaluations, and practical competency feedback.",
    icon: Lightbulb,
    bg: "bg-[#8CDDF5]",
  },
  {
    title: "Market Challenge & Mind Games",
    desc: "Live market simulations, strategic team challenges, and rapid problem-solving sprints.",
    icon: Target,
    bg: "bg-[#FFC6D9]",
  },
  {
    title: "Delhi Sightseeing & Culture",
    desc: "Curated cultural exposure and group exploration across New Delhi's iconic landmarks.",
    icon: Landmark,
    bg: "bg-[#FF8057]",
  },
];

export default function ImmersionPage() {
  const [days, setDays] = useState(4);
  const [students, setStudents] = useState(30);
  const baseEstimate = days * students * 3000;

  return (
    <div className="pb-16">
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
          Institutional Experiential Learning • New Delhi
        </span>

        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
          WHERE ACADEMIC THEORY MEETS REAL-WORLD EXECUTION.
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          InteractUp partners with universities and colleges to deliver customizable, multi-day immersion programmes in New Delhi—combining live market challenges, strategic workshops, mind games, and cultural exploration.
        </p>

        {/* Key Facts Strip */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Duration", value: "2–7 Days (Flexible)" },
            { label: "Cohort Size", value: "20+ Students" },
            { label: "Location", value: "New Delhi" },
            { label: "Starting From", value: "₹3,000 / student / day" },
          ].map((stat) => (
            <div key={stat.label} className="tactile-card rounded-2xl bg-white p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#605C6A]">
                {stat.label}
              </div>
              <p className="mt-2 font-display text-lg font-bold tabular-nums text-[#24212D]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Immersion Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold uppercase text-[var(--text-primary)] sm:text-3xl">
          Program Architecture
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`tactile-card rounded-3xl p-6 ${pillar.bg}`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[var(--outline-color)] bg-white">
                  <Icon className="h-5 w-5 text-[#24212D]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#24212D]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#24212D]/85">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Cohort Estimator */}
      <section className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="tactile-card-lg rounded-[28px] bg-[var(--tile-sky-bg)] p-7 sm:p-10">
          <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-1 font-display text-xs font-bold uppercase">
            Cohort Estimator
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold uppercase text-[var(--tile-sky-text)] sm:text-3xl">
            Estimate Your University Cohort
          </h2>
          <p className="mt-1 text-sm text-[var(--tile-sky-muted)]">
            Customizable per academic department. Base estimate calculated at ₹3,000 per student per day.
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="tactile-card rounded-2xl bg-white p-5">
              <div className="flex items-center justify-between">
                <label htmlFor="immersion-days" className="font-display text-sm font-bold">
                  Program Duration
                </label>
                <span className="rounded-full border border-[var(--outline-color)] bg-[#C9EF72] px-2.5 py-0.5 font-display text-xs font-bold tabular-nums">
                  {days} Days
                </span>
              </div>
              <input
                id="immersion-days"
                type="range"
                min={2}
                max={7}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="mt-4 w-full accent-[#7554E8]"
              />
            </div>

            <div className="tactile-card rounded-2xl bg-white p-5">
              <div className="flex items-center justify-between">
                <label htmlFor="immersion-students" className="font-display text-sm font-bold">
                  Cohort Size
                </label>
                <span className="rounded-full border border-[var(--outline-color)] bg-[#FFC6D9] px-2.5 py-0.5 font-display text-xs font-bold tabular-nums">
                  {students} Students
                </span>
              </div>
              <input
                id="immersion-students"
                type="range"
                min={20}
                max={120}
                step={5}
                value={students}
                onChange={(e) => setStudents(Number(e.target.value))}
                className="mt-4 w-full accent-[#7554E8]"
              />
            </div>
          </div>

          <div className="tactile-card mt-6 flex flex-col justify-between gap-4 rounded-2xl bg-[#FFF9F0] p-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-wider text-[#605C6A]">
                Estimated Starting Investment
              </p>
              <p className="mt-1 font-display text-2xl font-bold tabular-nums text-[#24212D] sm:text-3xl">
                ₹{baseEstimate.toLocaleString("en-IN")}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={AUTHENTIC_LINKS.whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#7554E8]  px-5 py-3 font-display text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Request Proposal</span>
              </a>
              <Link
                href="/colleges"
                className="tactile-btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-display text-sm font-bold text-[#24212D]"
              >
                <span>Campus Partnerships</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
