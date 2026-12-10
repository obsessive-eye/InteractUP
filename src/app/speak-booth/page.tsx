"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  RotateCcw,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { AUTHENTIC_LINKS } from "@/data/navigation";
import { usePlayground } from "@/components/shared/PlaygroundContext";
import { ThirtySecondChallenge } from "@/components/speak-booth/ThirtySecondChallenge";

const SPEAK_TOPICS = [
  {
    category: "Impromptu Debate",
    prompt: "Does building in public help students more than waiting until a project is polished?",
  },
  {
    category: "Leadership",
    prompt: "What makes someone a great team leader when everyone in the room is a peer?",
  },
  {
    category: "AI & Careers",
    prompt: "Which human skill becomes MORE valuable in a world where AI writes first drafts?",
  },
  {
    category: "Storytelling",
    prompt: "Tell a 60-second story about a mistake that taught you something unexpected.",
  },
  {
    category: "Campus Life",
    prompt: "If you could redesign one part of college orientation to help freshmen make real friends, what would it be?",
  },
];

const SELF_CHECK_ITEMS = [
"Opened with a clear hook or stance in the first 10 seconds",
"Kept pacing steady without rushing through key points",
"Used at least one concrete example or story",
"Ended with a crisp, memorable takeaway",
];

export default function SpeakBoothPage() {
  const [activeMode, setActiveMode] = useState<"practice" | "challenge">("practice");
  const [topicIdx, setTopicIdx] = useState(0);
  const [duration, setDuration] = useState(60);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const [checked, setChecked] = useState<string[]>([]);
  const { unlockBadge } = usePlayground();

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          unlockBadge("fluency-speaker");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, unlockBadge]);

  const selectDuration = (sec: number) => {
    setRunning(false);
    setDuration(sec);
    setSecondsLeft(sec);
  };

  const nextTopic = () => {
    setRunning(false);
    setSecondsLeft(duration);
    setTopicIdx((prev) => (prev + 1) % SPEAK_TOPICS.length);
  };

  const toggleCheck = (item: string) => {
    setChecked((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const topic = SPEAK_TOPICS[topicIdx];

  return (
    <div className="pb-16">
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
          Personal Development • Practice Booth
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
          SPEAK BOOTH.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)] sm:text-lg">
          Warm up before your next Fluency batch or debate round. Pick a timer, draw an impromptu prompt, and practice structuring your thoughts out loud.
        </p>

        {/* Experience Switcher */}
        <div
          role="tablist"
          aria-label="Speak Booth experiences"
          className="mt-7 grid gap-4 sm:grid-cols-2 lg:max-w-3xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === "practice"}
            onClick={() => setActiveMode("practice")}
            className={`tactile-card flex flex-col items-start rounded-2xl p-5 text-left transition-colors ${
              activeMode === "practice"
                ? "bg-[#C9EF72] text-[#24212D]"
                : "bg-white text-[#24212D] hover:bg-[#F6F0E7]"
            }`}
          >
            <span className="rounded-full border-2 border-[var(--outline-color)] bg-white px-2.5 py-0.5 font-display text-[11px] font-bold uppercase text-[#24212D]">
              01 — PRACTICE ROOM
            </span>
            <span className="mt-2.5 font-display text-lg font-bold text-[#24212D]">
              Structured Debate &amp; Timer
            </span>
            <span className="mt-1 text-xs text-[#24212D]/80">
              60s / 90s / 120s prompts + self-reflection checklist
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === "challenge"}
            onClick={() => setActiveMode("challenge")}
            className={`tactile-card flex flex-col items-start rounded-2xl p-5 text-left transition-colors ${
              activeMode === "challenge"
                ? "bg-[#7554E8] text-white"
                : "bg-white text-[#24212D] hover:bg-[#F6F0E7]"
            }`}
          >
            <span className="rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-2.5 py-0.5 font-display text-[11px] font-bold uppercase text-[#24212D]">
              02 — 30-SECOND CHALLENGE
            </span>
            <span
              className={`mt-2.5 font-display text-lg font-bold ${
                activeMode === "challenge" ? "text-white" : "text-[#24212D]"
              }`}
            >
              30-Second Speaker Booth
            </span>
            <span
              className={`mt-1 text-xs ${
                activeMode === "challenge" ? "text-white/90" : "text-[#605C6A]"
              }`}
            >
              Live vocal waveform &amp; instant confidence scorecard
            </span>
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className={activeMode === "practice" ? "block" : "hidden"}>
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive Prompt & Timer */}
          <div className="tactile-card-lg rounded-[28px] bg-[#E7DEFF] p-7 sm:p-9 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-1 font-display text-xs font-bold uppercase">
                {topic.category}
              </span>

              <div className="flex items-center gap-2">
                {[60, 90, 120].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => selectDuration(sec)}
                    className={`tactile-chip rounded-full px-3 py-1 font-display text-xs font-bold tabular-nums ${
                      duration === sec ? "bg-[#7554E8]  text-white" : "bg-white text-[#24212D]"
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
            </div>

            <div className="tactile-card mt-6 rounded-2xl bg-white p-6">
              <p className="font-display text-xl font-bold leading-snug text-[#24212D] sm:text-2xl">
                &ldquo;{topic.prompt}&rdquo;
              </p>
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="rounded-2xl border-2 border-[var(--outline-color)] bg-[#FFF9F0] px-5 py-3">
                <span className="block font-display text-[11px] font-bold uppercase text-[#605C6A]">
                  Practice Timer
                </span>
                <span className="font-display text-3xl font-bold tabular-nums text-[#24212D]">
                  {Math.floor(secondsLeft / 60)}:
                  {String(secondsLeft % 60).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    if (secondsLeft === 0) setSecondsLeft(duration);
                    setRunning((r) => !r);
                  }}
                  className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#7554E8]  px-5 py-3 font-display text-sm font-bold text-white"
                >
                  {running ? (
                    <>
                      <Pause className="h-4 w-4" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" aria-hidden="true" />
                      <span>Start Speaking</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setSecondsLeft(duration);
                  }}
                  aria-label="Reset timer"
                  className="tactile-btn inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#24212D]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={nextTopic}
                  className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#C9EF72] px-4 py-3 font-display text-sm font-bold text-[#24212D]"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <span>New Prompt</span>
                </button>
              </div>
            </div>

            <p className="mt-4 text-xs text-[#24212D]/75">
              Note: Local practice timer runs in your browser. Join a live Fluency batch for real peer and mentor feedback.
            </p>
          </div>

          {/* Self-Reflection & Live Fluency Pathway */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="tactile-card rounded-[28px] bg-white p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold uppercase text-[#24212D]">
                Self-Reflection Check
              </h2>
              <p className="mt-1 text-sm text-[#605C6A]">
                Tap each cue after your practice round:
              </p>
              <div className="mt-4 space-y-2.5">
                {SELF_CHECK_ITEMS.map((item) => {
                  const active = checked.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleCheck(item)}
                      className={`tactile-card flex w-full items-start gap-2.5 rounded-2xl p-3.5 text-left text-sm font-medium transition-colors ${
                        active ? "bg-[#C9EF72] text-[#24212D]" : "bg-[#FFF9F0] text-[#24212D]"
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          active ? "text-[#24212D]" : "text-[#605C6A]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="tactile-card rounded-[28px] bg-[#8CDDF5] p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#24212D]">
                Ready for a Live Speaking Table?
              </h2>
              <p className="mt-2 text-sm text-[#24212D]/85">
                Join InteractUp&apos;s 100% free weekly Fluency batches to practice with supportive peers.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={AUTHENTIC_LINKS.whatsappCommunity}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#7554E8]  px-5 py-2.5 font-display text-xs font-bold uppercase text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Join Fluency</span>
                </a>
                <Link
                  href="/initiatives/fluency"
                  className="tactile-btn inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 font-display text-xs font-bold text-[#24212D]"
                >
                  <span>Fluency Details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        </div>

        <div className={activeMode === "challenge" ? "block" : "hidden"}>
          <ThirtySecondChallenge />
        </div>
      </section>
    </div>
  );
}
