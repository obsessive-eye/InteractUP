import type { Metadata } from "next";
import { UniverseShowcaseSection } from "@/components/initiatives/UniverseShowcaseSection";
import { FinalCtaSection } from "@/components/shared/FinalCtaSection";

export const metadata: Metadata = {
  title: "Initiatives Universe",
  description:
  "Explore all 13 authentic InteractUp initiatives—from Fluency and Mind Nutrients to Blueprint Syndicate, Theatre Group, and Live Projects.",
};

export default function InitiativesPage() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-10 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#E7DEFF] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
          13 Specialized Circles &amp; Programs
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
          THE INTERACTUP UNIVERSE.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)] sm:text-lg">
          Every initiative is built around real human interaction, peer learning, and hands-on experiences—100% free for students and builders.
        </p>
      </section>

      <UniverseShowcaseSection />
      <FinalCtaSection />
    </div>
  );
}
