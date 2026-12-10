"use client";

import { usePlayground } from "@/components/shared/PlaygroundContext";

export function FinalCtaSection() {
  const { openJoinModal } = usePlayground();

  return (
    <section className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
      <div className="tactile-card-lg relative overflow-hidden rounded-[32px] bg-[#E7DEFF] px-6 py-12 sm:px-12 sm:py-16">
        <span
          aria-hidden="true"
          className="absolute -left-4 top-6 inline-flex rotate-12 items-center rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-4 py-1 font-display text-xs font-bold "
        >
          Say Hi!
        </span>
        <span
          aria-hidden="true"
          className="absolute -right-3 bottom-8 -rotate-12 rounded-full border-2 border-[var(--outline-color)] bg-[#FF8057] px-4 py-1 font-display text-xs font-bold "
        >
          100% Free
        </span>

        <h2 className="font-display text-3xl font-bold uppercase leading-tight text-[#24212D] sm:text-5xl">
          YOUR NEXT FAVOURITE MEMORY
          <br />
          STARTS WITH A HELLO.
        </h2>

        <p className="mx-auto mt-4 max-w-md text-base font-medium text-[#24212D]/85 sm:text-lg">
          Come curious. Leave connected.
        </p>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => openJoinModal("Join InteractUp Today")}
            className="tactile-btn inline-flex items-center justify-center rounded-full bg-[#7554E8] px-8 py-4 font-display text-base font-bold uppercase tracking-wide text-white"
          >
            <span>JOIN INTERACTUP</span>
          </button>
        </div>
      </div>
    </section>
  );
}
