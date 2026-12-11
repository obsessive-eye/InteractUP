"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { AUTHENTIC_LINKS } from "@/data/navigation";

const ARENA_CHALLENGES = [
  {
    id: "fluency-round",
    title: "Complete a 60-second Speak Booth or Fluency prompt",
    track: "Public Speaking",
    bg: "bg-[#C9EF72]",
  },
  {
    id: "circle-match",
    title: "Discover your circle in Find Your Circle",
    track: "Community",
    bg: "bg-[#8CDDF5]",
  },
  {
    id: "mind-nutrients-note",
    title: "Summarize one AI, valuation, or strategy insight for peers",
    track: "Mind Nutrients",
    bg: "bg-[#FFC6D9]",
  },
  {
    id: "connect-hello",
    title: "Say hello in a Connect Circle or Official WhatsApp thread",
    track: "Connection",
    bg: "bg-[#FF8057]",
  },
];

const LADDER_RULES = [
  {
    title: "Pauses on Loss",
    desc: "Losing a competitive round does not reset your rank—your progress level stays saved.",
  },
  {
    title: "Resume Journey",
    desc: "Your next win picks up right where your streak paused so consistency compounds.",
  },
  {
    title: "Verified Certificates",
    desc: "Official InteractUp competition and fluency streaks include verification IDs for resumes & LinkedIn.",
  },
];

export default function StreakArenaPage() {
  const [completed, setCompleted] = useState<string[]>(["circle-match"]);

  const toggleChallenge = (id: string) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="pb-16">
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#FF8057] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
          Consistency &amp; Rewards Ladder
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
          STREAK ARENA.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)] sm:text-lg">
          Consistent showing up builds real confidence. Win soft-skill competitions, fluency debates, and active showcases to climb the InteractUp Streak Rewards Ladder.
        </p>
      </section>

      {/* Streak System Rules */}
      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {LADDER_RULES.map((rule) => (
            <div key={rule.title} className="tactile-card rounded-3xl bg-white p-6">
              <ShieldCheck className="h-6 w-6 text-[#7554E8]" aria-hidden="true" />
              <h2 className="mt-3 font-display text-xl font-bold text-[#24212D]">
                {rule.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#605C6A]">
                {rule.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Local Challenge Tracker */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="tactile-card-lg rounded-[28px] bg-[var(--bg-soft-lime)] p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-1 font-display text-xs font-bold uppercase text-[#24212D]">
                Local Practice Tracker
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Weekly Consistency Checklist ({completed.length}/{ARENA_CHALLENGES.length})
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setCompleted([])}
              className="tactile-btn inline-flex items-center gap-2 self-start rounded-full bg-white px-4 py-2 font-display text-xs font-bold uppercase text-[#24212D]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {ARENA_CHALLENGES.map((ch) => {
              const done = completed.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => toggleChallenge(ch.id)}
                  className={`tactile-card flex items-start justify-between gap-4 rounded-2xl p-5 text-left transition-transform hover:-translate-y-0.5 ${
                    done ? ch.bg : "bg-white"
                  }`}
                >
                  <div>
                    <span className="rounded-full border border-[var(--outline-color)] bg-white px-2.5 py-0.5 font-display text-[11px] font-bold text-[#24212D]">
                      {ch.track}
                    </span>
                    <p className="mt-2.5 font-display text-base font-bold text-[#24212D]">
                      {ch.title}
                    </p>
                  </div>
                  <CheckCircle2
                    className={`h-6 w-6 shrink-0 ${
                      done ? "text-[#24212D]" : "text-[#605C6A]/40"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border-2 border-[var(--outline-color)] bg-white p-5 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-[#605C6A] sm:text-sm">
              Official Streak Rewards &amp; verified certificates are tracked during live InteractUp Fluency batches and national competitions.
            </p>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={AUTHENTIC_LINKS.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#7554E8]  px-5 py-2.5 font-display text-xs font-bold uppercase text-white"
              >
                <span>Join Live Batches</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/speak-booth"
                className="tactile-btn rounded-full bg-[#FFF9F0] px-4 py-2.5 font-display text-xs font-bold text-[#24212D]"
              >
                Open Speak Booth
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
