import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { AUTHENTIC_LINKS } from "@/data/navigation";
import { FinalCtaSection } from "@/components/shared/FinalCtaSection";
import { NationalCoreCommitteeSection } from "@/components/community/NationalCoreCommitteeSection";

export const metadata: Metadata = {
  title: "About InteractUp",
  description:
    "A 100% free, inclusive community ecosystem of 6,000+ members across 45+ campuses—bringing together students, professionals, and builders.",
};

const PHILOSOPHY_PILLARS = [
  {
    num: "01",
    title: "Meet People",
    desc: "Turn casual hellos into genuine, zero-ego friendships across disciplines.",
    bg: "bg-[#C9EF72]",
  },
  {
    num: "02",
    title: "Discover Interests",
    desc: "Explore 13 initiatives spanning speaking, AI, theatre, startups & wellbeing.",
    bg: "bg-[#8CDDF5]",
  },
  {
    num: "03",
    title: "Explore Experiences",
    desc: "Step into debates, improv warm-ups, live audits, and international meets.",
    bg: "bg-[#FFC6D9]",
  },
  {
    num: "04",
    title: "Build Connections",
    desc: "Collaborate across Engineering, Medical, Law, Management, Arts & Commerce.",
    bg: "bg-[#FF8057]",
  },
  {
    num: "05",
    title: "Create Memories",
    desc: "Show up curious and leave with stories worth telling.",
    bg: "bg-[#E7DEFF]",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
              Our Story &amp; Mission
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-5xl">
              YOU DON&apos;T HAVE TO BE GREAT TO START, BUT YOU HAVE TO START TO BE GREAT.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              InteractUp is a 100% free, inclusive community built for students across every discipline—Engineering, Medical, Law, Management, Commerce, Arts &amp; Sciences—alongside working professionals and founders across India.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full border-2 border-[var(--outline-color)] bg-white px-4 py-1.5 font-display text-sm font-bold text-[#24212D]">
                100% Free Ecosystem
              </span>
              <span className="rounded-full border-2 border-[var(--outline-color)] bg-[#8CDDF5] px-4 py-1.5 font-display text-sm font-bold tabular-nums text-[#24212D]">
                6,000+ Members Pan-India
              </span>
              <span className="rounded-full border-2 border-[var(--outline-color)] bg-[#FFC6D9] px-4 py-1.5 font-display text-sm font-bold tabular-nums text-[#24212D]">
                45+ Campuses
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="tactile-card-lg overflow-hidden rounded-[28px] bg-white p-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-[var(--outline-color)]">
                <Image
                  src="/assets/initiatives/core-community.jpg"
                  alt="InteractUp community members collaborating"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Pillar Philosophy */}
      <section className="border-y-2 border-[var(--outline-color)] bg-[var(--bg-secondary)] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-2xl font-bold uppercase text-[var(--text-primary)] sm:text-3xl">
            Our Philosophy
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PHILOSOPHY_PILLARS.map((p) => (
              <div
                key={p.num}
                className={`tactile-card rounded-3xl p-5 ${p.bg}`}
              >
                <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-white px-2.5 py-0.5 font-display text-xs font-bold tabular-nums">
                  {p.num}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#24212D]">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#24212D]/85">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete National Core Committee Directory */}
      <NationalCoreCommitteeSection />

      {/* Official Channels */}
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="tactile-card-lg flex flex-col justify-between gap-6 rounded-[28px] bg-[var(--tile-sky-bg)] p-7 sm:p-9 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-[var(--tile-sky-text)] sm:text-3xl">
              Connect Across Official Channels
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--tile-sky-muted)] sm:text-base">
              Follow InteractUp&apos;s journey, join weekly rooms, and say hello on our official channels.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:w-auto">
            <a
              href={AUTHENTIC_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn flex items-center justify-between gap-2 rounded-2xl bg-[#C9EF72] px-5 py-3.5 font-display text-sm font-bold text-[#24212D]"
            >
              <span>Official WhatsApp</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={AUTHENTIC_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn flex items-center justify-between gap-2 rounded-2xl bg-white px-5 py-3.5 font-display text-sm font-bold text-[#24212D]"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={AUTHENTIC_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn flex items-center justify-between gap-2 rounded-2xl bg-[#FFC6D9] px-5 py-3.5 font-display text-sm font-bold text-[#24212D]"
            >
              <span>Instagram</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </div>
  );
}
