"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle, ExternalLink } from "lucide-react";
import { NATIONAL_CORE_COMMITTEE } from "@/data/committee";
import { ACCENT_BG } from "@/lib/accents";
import { AUTHENTIC_LINKS } from "@/data/navigation";

const FILTER_GROUPS = [
"All",
"National Leadership",
"Core Committee",
] as const;

export function NationalCoreCommitteeSection() {
  const [groupFilter, setGroupFilter] = useState<string>("All");

  const visibleMembers =
    groupFilter === "All"
      ? NATIONAL_CORE_COMMITTEE
      : NATIONAL_CORE_COMMITTEE.filter((m) => m.group === groupFilter);

  const leadershipCount = NATIONAL_CORE_COMMITTEE.filter(
    (m) => m.group === "National Leadership"
  ).length;
  const coreCount = NATIONAL_CORE_COMMITTEE.filter(
    (m) => m.group === "Core Committee"
  ).length;

  return (
    <section
      id="committee"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#E7DEFF] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
            National Core Committee • Tenure 2026 - 2027
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-4xl">
            MEET THE NATIONAL CORE COMMITTEE.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Recognizing our dedicated student and alumni leadership steering InteractUp across diverse operational tenures.
          </p>
        </div>

        <a
          href={AUTHENTIC_LINKS.whatsappDirect}
          target="_blank"
          rel="noopener noreferrer"
          className="tactile-btn inline-flex items-center gap-2 self-start rounded-full bg-[#7554E8]  px-5 py-3 font-display text-xs font-bold uppercase text-white sm:text-sm"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Volunteer for NGO &amp; Core Team</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Group Filter Pills */}
      <div
        className="mt-7 flex flex-wrap gap-2.5"
        role="tablist"
        aria-label="Filter National Core Committee by group"
      >
        {FILTER_GROUPS.map((group) => {
          const active = groupFilter === group;
          const count =
            group === "All"
              ? NATIONAL_CORE_COMMITTEE.length
              : group === "National Leadership"
              ? leadershipCount
              : coreCount;
          return (
            <button
              key={group}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setGroupFilter(group)}
              className={`tactile-chip rounded-full px-4 py-2 font-display text-xs font-bold sm:text-sm ${
                active
                  ? "bg-[#7554E8]  text-white"
                  : "bg-white text-[#24212D] hover:bg-[#F6F0E7]"
              }`}
            >
              {group} ({count})
            </button>
          );
        })}
      </div>

      {/* Complete Roster Grid */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleMembers.map((member) => (
          <article
            key={member.id}
            className="tactile-card tactile-card-interactive flex h-full flex-col justify-between rounded-3xl bg-white p-5"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                {member.image ? (
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-[var(--outline-color)] bg-[#FFF9F0]">
                    <Image
                      src={member.image}
                      alt={`${member.name} — ${member.designation}`}
                      fill
                      sizes="64px"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div
                    aria-label={`${member.name} avatar`}
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-[var(--outline-color)] font-display text-xl font-bold ${ACCENT_BG[member.accent]}`}
                  >
                    {member.initials}
                  </div>
                )}

                <span
                  className={`rounded-full border-2 border-[var(--outline-color)] px-3 py-0.5 font-display text-xs font-bold ${
                    member.group === "National Leadership"
                      ? "bg-[#C9EF72] text-[#24212D]"
                      : "bg-[#F6F0E7] text-[#24212D]"
                  }`}
                >
                  {member.designation}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-[#24212D]">
                {member.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#605C6A]">
                {member.trait}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t-2 border-[#F6F0E7] pt-3">
              <span className="font-display text-xs font-bold uppercase tracking-wider text-[#7554E8]">
                {member.group}
              </span>
              <span className="font-display text-xs font-medium tabular-nums text-[#605C6A]">
                {member.tenure}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
