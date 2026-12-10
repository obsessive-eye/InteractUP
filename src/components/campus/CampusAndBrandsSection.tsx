"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function CampusAndBrandsSection() {
  return (
    <section
      id="impact"
      className="border-y-2 border-[var(--outline-color)] bg-[var(--bg-soft-sky)] px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
        {/* Section 09 — Campus Connections */}
        <div className="tactile-card-lg flex flex-col justify-between rounded-[28px] bg-white p-7 dark:border-[#24212D] dark:shadow-[6px_6px_0_#000000] sm:p-9">
          <div>
            <span className="inline-block rounded-full border-2 border-[#24212D] bg-[#C9EF72] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
              45+ Campuses Pan-India
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-tight text-[#24212D]">
              YOUR CAMPUS IS PART OF SOMETHING BIGGER.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#605C6A] sm:text-base">
              Built for colleges, campus representatives, student communities, and institutional coordinators across Engineering, Medical, Law, Management, Commerce, Arts &amp; Sciences.
            </p>

            <ul className="mt-5 space-y-2.5 text-sm font-medium text-[#24212D]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7554E8]" aria-hidden="true" />
                <span>Verified campus visibility &amp; national student reach</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7554E8]" aria-hidden="true" />
                <span>Live industry projects &amp; curated internship pathways</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7554E8]" aria-hidden="true" />
                <span>International delegation &amp; fluency chapter access</span>
              </li>
            </ul>
          </div>

          <div className="mt-7">
            <Link
              href="/colleges"
              className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#7554E8] px-6 py-3 font-display text-sm font-bold uppercase text-white dark:border-[#24212D] dark:shadow-[4px_4px_0_#24212D]"
            >
              <span>START A CAMPUS CHAPTER</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Section 10 — Brand and Industry Collaboration */}
        <div className="tactile-card-lg flex flex-col justify-between rounded-[28px] bg-[#FFF9F0] p-7 dark:border-[#24212D] dark:shadow-[6px_6px_0_#000000] sm:p-9">
          <div>
            <span className="inline-block rounded-full border-2 border-[#24212D] bg-[#FFC6D9] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
              Brands &amp; Industry Partners
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-tight text-[#24212D]">
              GOOD THINGS HAPPEN WHEN PEOPLE CONNECT.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#605C6A] sm:text-base">
              Our vetted pan-India cohorts of multidisciplinary student leaders execute structured on-ground assignments across Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata, and Tier-2/3 hubs.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
              "Campus Activations",
              "Youth Engagement",
              "Live Projects",
              "Brand Collaborations",
              "Market Research",
              "Mystery Audits",
              "Corporate Initiatives",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border-2 border-[#24212D] bg-white px-3 py-1 font-display text-xs font-bold text-[#24212D]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-7">
            <Link
              href="/companies"
              className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#FF8057] px-6 py-3 font-display text-sm font-bold uppercase text-[#24212D] dark:border-[#24212D] dark:shadow-[4px_4px_0_#24212D]"
            >
              <span>LET&apos;S COLLABORATE</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
