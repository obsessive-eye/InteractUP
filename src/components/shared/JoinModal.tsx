"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, MessageCircle, Compass, ExternalLink } from "lucide-react";
import { usePlayground } from "./PlaygroundContext";
import { AUTHENTIC_LINKS } from "@/data/navigation";
import { PASSPORT_BADGES } from "@/data/interests";

export function JoinModal() {
  const { isJoinOpen, joinContext, closeJoinModal, unlockedBadges } = usePlayground();

  useEffect(() => {
    if (!isJoinOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeJoinModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isJoinOpen, closeJoinModal]);

  if (!isJoinOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#24212D]/60 p-4 backdrop-blur-xs"
      onClick={closeJoinModal}
    >
      <div
        className="tactile-card-lg relative w-full max-w-lg rounded-3xl bg-[#FFF9F0] p-6 sm:p-8 [--outline-color:#24212D] [--offset-shadow-color:#24212D]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeJoinModal}
          aria-label="Close join dialog"
          className="tactile-btn absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#24212D]"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
          100% Free • Pan-India Ecosystem
        </span>

        <h2
          id="join-modal-title"
          className="mt-4 font-display text-2xl font-bold uppercase leading-tight text-[#24212D] sm:text-3xl"
        >
          {joinContext}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#605C6A] sm:text-base">
          Come curious. Leave connected. Jump into the official WhatsApp community, pick your circle, or say hello on LinkedIn &amp; Instagram.
        </p>

        <div className="mt-6 grid gap-3">
          <a
            href={AUTHENTIC_LINKS.whatsappCommunity}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn flex items-center justify-between rounded-2xl bg-[#7554E8]  px-5 py-3.5 font-display text-sm font-bold text-white sm:text-base"
          >
            <span className="flex items-center gap-2.5">
              <MessageCircle className="h-5 w-5" />
              JOIN OFFICIAL WHATSAPP COMMUNITY
            </span>
            <ExternalLink className="h-4 w-4" />
          </a>

          <Link
            href="/find-your-circle"
            onClick={closeJoinModal}
            className="tactile-btn flex items-center justify-between rounded-2xl bg-[#C9EF72] px-5 py-3.5 font-display text-sm font-bold text-[#24212D] sm:text-base"
          >
            <span className="flex items-center gap-2.5">
              <Compass className="h-5 w-5" />
              FIND YOUR CIRCLE BY INTERESTS
            </span>
            <span aria-hidden="true">→</span>
          </Link>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={AUTHENTIC_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn flex items-center justify-center gap-2 rounded-2xl bg-[#8CDDF5] px-4 py-3 font-display text-sm font-bold text-[#24212D]"
            >
              LinkedIn
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={AUTHENTIC_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn flex items-center justify-center gap-2 rounded-2xl bg-[#FFC6D9] px-4 py-3 font-display text-sm font-bold text-[#24212D]"
            >
              Instagram
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border-2 border-[var(--outline-color)] bg-[#F6F0E7] p-4">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
              Your Playground Passport
            </span>
            <span className="font-display text-xs font-bold tabular-nums text-[#7554E8]">
              {unlockedBadges.length}/{PASSPORT_BADGES.length} Unlocked
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {PASSPORT_BADGES.map((badge) => {
              const unlocked = unlockedBadges.includes(badge.id);
              return (
                <span
                  key={badge.id}
                  className={`rounded-full border-2 border-[var(--outline-color)] px-2.5 py-0.5 font-display text-xs font-bold ${
                    unlocked ? "bg-[#C9EF72] text-[#24212D]" : "bg-white/60 text-[#605C6A]"
                  }`}
                >
                  {unlocked ? "✓ " : "○ "}
                  {badge.title}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
