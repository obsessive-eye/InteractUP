"use client";

import Image from "next/image";
import { MessageCircle, ExternalLink, CheckCircle2 } from "lucide-react";
import { CommunityWallSection } from "@/components/community/CommunityWallSection";
import { SurpriseMeSection } from "@/components/discovery/SurpriseMeSection";
import { PASSPORT_BADGES } from "@/data/interests";
import { AUTHENTIC_LINKS } from "@/data/navigation";
import { usePlayground } from "@/components/shared/PlaygroundContext";
import { ACCENT_BG } from "@/lib/accents";

export default function CommunityPage() {
  const { unlockedBadges, unlockBadge } = usePlayground();

  return (
    <div className="pb-12">
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#FFC6D9] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
          Community Stories &amp; Moments
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
          STRANGERS TODAY. STORIES TOMORROW.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)] sm:text-lg">
          Real students, young professionals, and founders showing up across 45+ campuses. Click any Polaroid below to open the lightbox.
        </p>
      </section>

      <CommunityWallSection />

      {/* Community Passport */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="tactile-card-lg rounded-[28px] bg-white p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#E7DEFF] px-3 py-1 font-display text-xs font-bold uppercase">
                Digital Participation Pass
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#24212D] sm:text-3xl">
                Your Community Passport
              </h2>
            </div>
            <span className="rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-4 py-1.5 font-display text-sm font-bold tabular-nums text-[#24212D]">
              {unlockedBadges.length} / {PASSPORT_BADGES.length} Unlocked
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PASSPORT_BADGES.map((badge) => {
              const unlocked = unlockedBadges.includes(badge.id);
              return (
                <button
                  key={badge.id}
                  type="button"
                  onClick={() => unlockBadge(badge.id)}
                  className={`tactile-card flex flex-col justify-between rounded-2xl p-5 text-left transition-transform hover:-translate-y-0.5 ${
                    unlocked ? ACCENT_BG[badge.accent] : "bg-[var(--bg-secondary)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold uppercase">
                        {unlocked ? "Unlocked" : "Tap to Claim"}
                      </span>
                      <CheckCircle2
                        className={`h-4 w-4 ${unlocked ? "text-[#24212D]" : "text-[#605C6A]/40"}`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#24212D]">
                      {badge.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#24212D]/80">
                      {badge.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Surprise Me + Icebreaker */}
      <SurpriseMeSection />

      {/* National Core Committee & Official WhatsApp Band */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="tactile-card-lg flex flex-col justify-between rounded-[28px] bg-[#E7DEFF] p-7 sm:p-9">
            <div className="flex items-start gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-[var(--outline-color)] bg-white">
                <Image
                  src="/assets/images/committee/somyaditya.png"
                  alt="National Core Committee"
                  fill
                  sizes="64px"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <span className="rounded-full border border-[var(--outline-color)] bg-white px-2.5 py-0.5 font-display text-xs font-bold">
                  National Core Committee
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#24212D]">
                  Volunteer &amp; Lead With Us
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#24212D]/85">
                  Students and young builders across India volunteer with the NGO &amp; National Core Committee to run fluency batches, city chapters, and social drives.
                </p>
              </div>
            </div>
            <div className="mt-6">
              <a
                href={AUTHENTIC_LINKS.whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-display text-sm font-bold text-[#24212D]"
              >
                <span>Inquire About Core Committee</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="tactile-card-lg flex flex-col justify-between rounded-[28px] bg-[#C9EF72] p-7 sm:p-9">
            <div>
              <span className="rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-0.5 font-display text-xs font-bold uppercase">
                Live Community Chat
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#24212D] sm:text-3xl">
                Jump Into Official WhatsApp
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#24212D]/85 sm:text-base">
                Get instant updates on weekend Fluency tables, Connect Circle city meetups, Mind Nutrients batches, and Live Project openings.
              </p>
            </div>
            <div className="mt-6">
              <a
                href={AUTHENTIC_LINKS.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#7554E8]  px-6 py-3 font-display text-sm font-bold uppercase text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>JOIN WHATSAPP COMMUNITY</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
