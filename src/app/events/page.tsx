"use client";

import Link from "next/link";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { EventDiscoverySection } from "@/components/events/EventDiscoverySection";
import { AUTHENTIC_LINKS } from "@/data/navigation";
import { usePlayground } from "@/components/shared/PlaygroundContext";

export default function EventsPage() {
  const { openJoinModal } = usePlayground();

  return (
    <div className="pb-16">
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-4 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#8CDDF5] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
          Live &amp; Weekly Schedule
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
          THERE&apos;S ALWAYS SOMETHING HAPPENING.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)] sm:text-lg">
          Explore weekly Fluency batches, Connect Circle chapter mixers, Mind Nutrients cohorts, and national competitions. Sample schedule cards are clearly marked.
        </p>

        {/* Featured Upcoming Banner */}
        <div className="tactile-card-lg mt-8 flex flex-col justify-between gap-6 rounded-[28px] bg-[#8CDDF5] p-7 sm:p-9 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-3 py-0.5 font-display text-xs font-bold text-[#24212D]">
                Active Slots • 100% Free
              </span>
              <span className="rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-0.5 font-display text-xs font-bold text-[#24212D]">
                Mon / Wed &amp; Weekend Batches
              </span>
              <span className="rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-0.5 font-display text-xs font-bold text-[#24212D]">
                Online Small-Group Room
              </span>
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-[#24212D] sm:text-3xl">
              Fluency Chapters: Impromptu Speaking &amp; Stage Confidence
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#24212D]/85 sm:text-base">
              Batch sizes are kept small (4–6 people) so everyone gets real speaking time, constructive feedback, and a supportive space to beat stage fear.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={AUTHENTIC_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#7554E8]  px-6 py-3.5 font-display text-sm font-bold uppercase text-white"
            >
              <span>SAVE MY SPOT</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/initiatives/fluency"
              className="tactile-btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-3.5 font-display text-sm font-bold text-[#24212D]"
            >
              About Fluency
            </Link>
          </div>
        </div>
      </section>

      <EventDiscoverySection showHeader={false} />

      {/* Announcements & Community Updates */}
      <section id="announcements" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="tactile-card-lg rounded-[28px] bg-[var(--bg-soft-lime)] p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-0.5 font-display text-xs font-bold uppercase text-[#24212D]">
                Live Hub Console
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase text-[var(--text-primary)] sm:text-3xl">
                Announcements &amp; Updates
              </h2>
            </div>
            <a
              href={AUTHENTIC_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn self-start rounded-full bg-white px-5 py-2.5 font-display text-xs font-bold uppercase text-[#24212D]"
            >
              Get Live Alerts →
            </a>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <article className="tactile-card rounded-2xl bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-[var(--outline-color)] bg-[#C9EF72] px-2.5 py-0.5 font-display text-xs font-bold text-[#24212D]">
                  Active Slots
                </span>
                <span className="font-display text-xs font-bold text-[#605C6A]">
                  Verified Format
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[#24212D]">
                Mrs. Shukla&apos;s Fluency Chapters: Mon/Wed Slots
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#605C6A]">
                Intensive impromptu speaking and operations coaching batches. Batch sizes are strictly capped at 4 people to maximize diagnostics and real speaking time.
              </p>
              <a
                href={AUTHENTIC_LINKS.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase text-[#7554E8] hover:underline"
              >
                <span>Inquire for Slot Allocation</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </article>

            <article className="tactile-card rounded-2xl bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-[var(--outline-color)] bg-[#FFC6D9] px-2.5 py-0.5 font-display text-xs font-bold text-[#24212D]">
                  Community Update
                </span>
                <span className="font-display text-xs font-bold text-[#605C6A]">
                  City Chapters
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[#24212D]">
                Connect Circle: Offline City Chapter Mixers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#605C6A]">
                Offline city chapter mixers (including Bengaluru and pan-India hubs) bring together students and young professionals for zero-ego referrals, CV diagnostics, and real friendships.
              </p>
              <Link
                href="/community"
                className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase text-[#7554E8] hover:underline"
              >
                <span>Explore Connect Circle</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Host or Suggest an Event */}
      <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="tactile-card-lg flex flex-col items-start justify-between gap-6 rounded-[28px] bg-[#FFC6D9] p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="font-display text-2xl font-bold uppercase text-[#24212D] sm:text-3xl">
              WANT TO HOST OR SUGGEST A SESSION?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#24212D]/85 sm:text-base">
              Have a workshop idea, campus debate, or city meetup you want to co-host with InteractUp? Pitch it to the community team.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openJoinModal("Suggest or Host an InteractUp Event")}
            className="tactile-btn inline-flex shrink-0 items-center gap-2 rounded-full bg-[#7554E8]  px-6 py-3.5 font-display text-sm font-bold uppercase text-white"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Pitch an Event</span>
          </button>
        </div>
      </section>
    </div>
  );
}
