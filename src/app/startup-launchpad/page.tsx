"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  CheckCircle2,
  ArrowRight,
  Layers,
  MessageCircle,
} from "lucide-react";
import { AUTHENTIC_LINKS } from "@/data/navigation";

const LAUNCHPAD_STEPS = [
  {
    title: "MVP Testing",
    desc: "Launch a functional, simple mockup or prototype of your idea to real community peers.",
    bg: "bg-[#C9EF72]",
  },
  {
    title: "Co-Founder Matchmaking",
    desc: "Interconnect with student builders, designers, and operators across Engineering, Law & Management.",
    bg: "bg-[#8CDDF5]",
  },
  {
    title: "Weekly Peer Ownership",
    desc: "Zero transactional card-swapping. Weekly check-ins focused on resolving launch roadblocks.",
    bg: "bg-[#FFC6D9]",
  },
];

const MVP_CHECKLIST = [
"Write your problem statement in 2 clear sentences",
"Identify 5 real peers or students to test your idea with",
"Build a lightweight clickable mockup or landing page",
"Share your prototype in Blueprint Syndicate for candid feedback",
"Prepare a 3-minute story for Start-Up Group pitch sessions",
];

export default function StartupLaunchpadPage() {
  const [checked, setChecked] = useState<string[]>([MVP_CHECKLIST[0]]);

  const toggleItem = (item: string) => {
    setChecked((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  return (
    <div className="pb-16">
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#FF8057] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
          Builders Launchpad
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
          START UP LAUNCHPAD.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)] sm:text-lg">
          Turn theories into real execution. Co-create early-stage products, test MVPs with real humans, and connect with co-builders across India.
        </p>
      </section>

      {/* 3 Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {LAUNCHPAD_STEPS.map((step) => (
            <div key={step.title} className={`tactile-card rounded-3xl p-6 ${step.bg}`}>
              <Layers className="h-6 w-6 text-[#24212D]" aria-hidden="true" />
              <h2 className="mt-3 font-display text-xl font-bold text-[#24212D]">
                {step.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#24212D]/85">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive MVP Readiness Checklist */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="tactile-card-lg rounded-[28px] bg-white p-7 sm:p-9 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-bold uppercase text-[#24212D]">
                MVP Launch Checklist
              </h2>
              <span className="rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-3 py-0.5 font-display text-xs font-bold tabular-nums">
                {checked.length}/{MVP_CHECKLIST.length} Ready
              </span>
            </div>
            <p className="mt-1 text-sm text-[#605C6A]">
              Track your early-stage execution steps before stepping into a pitch or demo session:
            </p>

            <div className="mt-5 space-y-2.5">
              {MVP_CHECKLIST.map((item) => {
                const active = checked.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleItem(item)}
                    className={`tactile-card flex w-full items-start gap-3 rounded-2xl p-4 text-left text-sm font-medium transition-colors ${
                      active ? "bg-[var(--bg-soft-lime)] text-[#24212D]" : "bg-[#FFF9F0] text-[#24212D]"
                    }`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        active ? "text-[#7554E8]" : "text-[#605C6A]/50"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="tactile-card-lg rounded-[28px] bg-[#E7DEFF] p-7">
              <Users className="h-6 w-6 text-[#7554E8]" aria-hidden="true" />
              <h2 className="mt-3 font-display text-2xl font-bold text-[#24212D]">
                Connected Initiatives
              </h2>
              <p className="mt-2 text-sm text-[#24212D]/85">
                Start Up Launchpad bridges directly into InteractUp&apos;s two flagship builder initiatives:
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href="/initiatives/blueprint-syndicate"
                  className="tactile-btn flex items-center justify-between rounded-2xl bg-white px-5 py-3.5 font-display text-sm font-bold text-[#24212D]"
                >
                  <span>Blueprint Syndicate (Prototype Lab)</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/initiatives/startup-group"
                  className="tactile-btn flex items-center justify-between rounded-2xl bg-[#C9EF72] px-5 py-3.5 font-display text-sm font-bold text-[#24212D]"
                >
                  <span>Start-Up Group (Expos &amp; Summits)</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={AUTHENTIC_LINKS.whatsappCommunity}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn flex items-center justify-between rounded-2xl bg-[#7554E8]  px-5 py-3.5 font-display text-sm font-bold text-white"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Join Builders on WhatsApp</span>
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
