import type { Metadata } from "next";
import { FindYourCircleWidget } from "@/components/discovery/FindYourCircleWidget";
import { SurpriseMeSection } from "@/components/discovery/SurpriseMeSection";

export const metadata: Metadata = {
  title: "Find Your Circle",
  description:
  "Select your interests and discover the InteractUp initiatives, circles, and communities built for you.",
};

export default function FindYourCirclePage() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
          Interest Discovery Playground
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
          FIND YOUR CIRCLE.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)] sm:text-lg">
          No forms, no personal data required. Pick what excites you and we&apos;ll match you with the right InteractUp initiatives right away.
        </p>
      </section>

      <FindYourCircleWidget />
      <SurpriseMeSection />
    </div>
  );
}
