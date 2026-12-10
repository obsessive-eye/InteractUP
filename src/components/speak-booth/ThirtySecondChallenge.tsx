"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import {
  Mic,
  Square,
  RefreshCw,
  Activity,
  Gauge,
  AlertCircle,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { AUTHENTIC_LINKS } from "@/data/navigation";
import { usePlayground } from "@/components/shared/PlaygroundContext";

const GENZ_TOPICS = [
  "Hot take: Is AI making us more creative or just faster at being average?",
  "Pitch an app you wish existed for your college campus in 30 seconds.",
  "Why does everyone have main-character energy at 2 AM but zero motivation at 9 AM?",
  "If you could delete one social media habit from Gen-Z forever, what would it be?",
  "Coffee chats vs. cold DMs: what actually gets you real opportunities?",
  "What is one skill every student should learn before graduating that isn't on any syllabus?",
  "Unpopular opinion: Networking events are awkward—how would you fix them?",
  "Describe your dream weekend project without using any corporate buzzwords.",
];

const FILLER_REGEX = /\b(um+|uh+|like|basically|actually|literally|you know|sort of|kind of|so yeah)\b/gi;

interface DiagnosticReport {
  durationSeconds: number;
  vocalActivityPct: number;
  avgEnergyScore: number;
  transcriptAvailable: boolean;
  wordCount: number;
  wpm: number | null;
  fillerCount: number | null;
  fillerWordsFound: string[];
  estimatedConfidenceLabel: string;
  estimatedConfidenceScore: number;
}

type SpeechRecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((ev: { results: ArrayLike<{ 0: { transcript: string }; isFinal: boolean }> }) => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};

export function ThirtySecondChallenge() {
  const [topicIdx, setTopicIdx] = useState(0);
  const [status, setStatus] = useState<"idle" | "recording" | "complete">("idle");
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [micError, setMicError] = useState<string | null>(null);
  const [liveTranscript, setLiveTranscript] = useState("");
  const [report, setReport] = useState<DiagnosticReport | null>(null);
  const { unlockBadge } = usePlayground();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number>(0);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const transcriptRef = useRef<string>("");
  const elapsedRef = useRef<number>(0);
  const energySamplesRef = useRef<number[]>([]);
  const activeFramesRef = useRef<number>(0);
  const totalFramesRef = useRef<number>(0);

  const cleanupAudio = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => cleanupAudio();
  }, [cleanupAudio]);

  const finishChallenge = useCallback(() => {
    cleanupAudio();
    const recordedSec = Math.max(1, elapsedRef.current);
    const totalFrames = Math.max(1, totalFramesRef.current);
    const vocalActivityPct = Math.round((activeFramesRef.current / totalFrames) * 100);
    const avgSample =
      energySamplesRef.current.length > 0
        ? energySamplesRef.current.reduce((a, b) => a + b, 0) / energySamplesRef.current.length
        : 0;
    const avgEnergyScore = Math.min(100, Math.round((avgSample / 110) * 100));

    const text = transcriptRef.current.trim();
    const words = text ? text.split(/\s+/).filter(Boolean) : [];
    const transcriptAvailable = words.length > 0;
    const wpm = transcriptAvailable ? Math.round((words.length / recordedSec) * 60) : null;
    const matches = transcriptAvailable ? text.match(FILLER_REGEX) || [] : [];
    const fillerCount = transcriptAvailable ? matches.length : null;
    const uniqueFillers = Array.from(new Set(matches.map((m) => m.toLowerCase())));

    // Transparent estimated confidence signal from actual measured vocal presence + pace
    let estScore = Math.round(vocalActivityPct * 0.55 + avgEnergyScore * 0.45);
    if (wpm !== null) {
      if (wpm >= 110 && wpm <= 165) estScore = Math.min(100, estScore + 12);
      else if (wpm < 80) estScore = Math.max(20, estScore - 8);
    }
    if (fillerCount !== null && fillerCount > 3) {
      estScore = Math.max(20, estScore - (fillerCount - 3) * 4);
    }
    estScore = Math.max(10, Math.min(100, estScore));

    const estLabel =
      estScore >= 75
        ? "Strong Presence"
        : estScore >= 45
        ? "Steady & Building"
        : "Warm-Up Needed";

    setReport({
      durationSeconds: recordedSec,
      vocalActivityPct,
      avgEnergyScore,
      transcriptAvailable,
      wordCount: words.length,
      wpm,
      fillerCount,
      fillerWordsFound: uniqueFillers,
      estimatedConfidenceLabel: estLabel,
      estimatedConfidenceScore: estScore,
    });
    setStatus("complete");
    unlockBadge("fluency-speaker");
  }, [cleanupAudio, unlockBadge]);

  useEffect(() => {
    if (status !== "recording") return;
    const interval = window.setInterval(() => {
      elapsedRef.current += 1;
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          finishChallenge();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [status, finishChallenge]);

  const startChallenge = async () => {
    setMicError(null);
    setReport(null);
    setLiveTranscript("");
    transcriptRef.current = "";
    elapsedRef.current = 0;
    energySamplesRef.current = [];
    activeFramesRef.current = 0;
    totalFramesRef.current = 0;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError("Your browser does not support microphone capture. Try Chrome or Edge over HTTPS/localhost.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextCtor();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      // Optional browser SpeechRecognition for real word & filler-word counting
      const win = window as unknown as {
        SpeechRecognition?: new () => SpeechRecognitionLike;
        webkitSpeechRecognition?: new () => SpeechRecognitionLike;
      };
      const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
      if (SpeechRec) {
        try {
          const rec = new SpeechRec();
          rec.continuous = true;
          rec.interimResults = true;
          rec.lang = "en-US";
          rec.onresult = (ev) => {
            let full = "";
            for (let i = 0; i < ev.results.length; i++) {
              full += ev.results[i][0].transcript + " ";
            }
            transcriptRef.current = full.trim();
            setLiveTranscript(transcriptRef.current);
          };
          rec.onerror = () => {
            // Speech recognition errors shouldn't break audio waveform recording
          };
          rec.start();
          recognitionRef.current = rec;
        } catch {
          // Ignore if speech recognition cannot start
        }
      }

      setSecondsLeft(30);
      setStatus("recording");

      const draw = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const c2d = canvas.getContext("2d");
        if (!c2d) return;

        analyser.getByteFrequencyData(dataArray);
        const avg =
          dataArray.reduce((sum, val) => sum + val, 0) / dataArray.length;
        energySamplesRef.current.push(avg);
        totalFramesRef.current += 1;
        if (avg > 14) activeFramesRef.current += 1;

        const w = canvas.width;
        const h = canvas.height;
        c2d.fillStyle = "#14121D";
        c2d.fillRect(0, 0, w, h);

        const barCount = 40;
        const gap = 4;
        const barWidth = (w - gap * (barCount - 1)) / barCount;
        const palette = ["#7554E8", "#8CDDF5", "#C9EF72", "#FFC6D9", "#FF8057"];

        for (let i = 0; i < barCount; i++) {
          const val = dataArray[i % dataArray.length];
          const barHeight = Math.max(6, (val / 255) * (h - 18));
          const x = i * (barWidth + gap);
          const y = (h - barHeight) / 2;
          c2d.fillStyle = palette[i % palette.length];
          c2d.beginPath();
          c2d.roundRect(x, y, barWidth, barHeight, 4);
          c2d.fill();
        }

        rafRef.current = requestAnimationFrame(draw);
      };

      rafRef.current = requestAnimationFrame(draw);
    } catch {
      setMicError(
        "Microphone permission was denied or no microphone was found. Please allow microphone access in your browser and try again."
      );
    }
  };

  const nextTopic = () => {
    setTopicIdx((prev) => (prev + 1) % GENZ_TOPICS.length);
  };

  const resetChallenge = () => {
    cleanupAudio();
    setStatus("idle");
    setSecondsLeft(30);
    setReport(null);
    setLiveTranscript("");
    setMicError(null);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left: 30-Second Challenge Stage */}
      <div className="tactile-card-lg rounded-[28px] bg-[var(--tile-sky-bg)] p-7 sm:p-9 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
            STAGE ANXIETY ANNIHILATOR
          </span>
          <span className="rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-1 font-display text-xs font-bold tabular-nums text-[#24212D]">
            30-Second Sprint
          </span>
        </div>

        <h2 className="mt-4 font-display text-2xl font-bold uppercase leading-tight text-[var(--tile-sky-text)] sm:text-3xl">
          THE 30-SECOND SPEAKER BOOTH
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--tile-sky-muted)] sm:text-base">
          Ditch the speech jitters. Click &ldquo;Start Challenge&rdquo;, get a spontaneous Gen-Z topic, speak for 30 seconds, and get an instant confidence diagnostic scorecard.
        </p>

        {/* Spontaneous Topic Card */}
        <div className="tactile-card mt-6 rounded-2xl bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-xs font-bold uppercase tracking-wider text-[#7554E8]">
              Spontaneous Gen-Z Topic
            </span>
            {status === "idle" && (
              <button
                type="button"
                onClick={nextTopic}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--outline-color)] bg-[#FFF9F0] px-3 py-1 font-display text-xs font-bold text-[#24212D] hover:bg-[#C9EF72]"
              >
                <RefreshCw className="h-3 w-3" aria-hidden="true" />
                <span>Swap Topic</span>
              </button>
            )}
          </div>
          <p className="mt-2.5 font-display text-xl font-bold leading-snug text-[#24212D] sm:text-2xl">
            &ldquo;{GENZ_TOPICS[topicIdx]}&rdquo;
          </p>
        </div>

        {/* Real-Time Waveform Canvas */}
        <div className="mt-5 overflow-hidden rounded-2xl border-2 border-[var(--outline-color)] bg-[#14121D] p-3">
          <div className="mb-2 flex items-center justify-between text-xs font-bold text-[#FFF9F0]">
            <span className="flex items-center gap-1.5 font-display uppercase tracking-wider text-[#8CDDF5]">
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              {status === "recording" ? "Live Vocal Frequency" : "Audio Waveform Ready"}
            </span>
            <span className="font-display text-lg tabular-nums text-[#C9EF72]">
              0:{String(secondsLeft).padStart(2, "0")}
            </span>
          </div>
          <canvas
            ref={canvasRef}
            width={560}
            height={96}
            aria-label="Real-time microphone audio waveform"
            className="h-24 w-full rounded-xl bg-[#14121D]"
          />
          {status === "recording" && liveTranscript && (
            <p className="mt-2 line-clamp-2 text-xs text-[#B8B2C8]">
              Live capture: &ldquo;{liveTranscript}&rdquo;
            </p>
          )}
        </div>

        {micError && (
          <div
            role="alert"
            className="tactile-card mt-4 flex items-start gap-2.5 rounded-2xl bg-[#FFC6D9] p-4 text-sm font-medium text-[#24212D]"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{micError}</span>
          </div>
        )}

        {/* Controls */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {status === "idle" && (
            <button
              type="button"
              onClick={startChallenge}
              className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#7554E8] px-6 py-3.5 font-display text-sm font-bold uppercase text-white"
            >
              <Mic className="h-4 w-4" aria-hidden="true" />
              <span>Start Challenge</span>
            </button>
          )}

          {status === "recording" && (
            <button
              type="button"
              onClick={finishChallenge}
              className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#FF8057] px-6 py-3.5 font-display text-sm font-bold uppercase text-[#24212D]"
            >
              <Square className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Finish &amp; Analyze</span>
            </button>
          )}

          {status === "complete" && (
            <button
              type="button"
              onClick={() => {
                nextTopic();
                resetChallenge();
              }}
              className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#C9EF72] px-6 py-3.5 font-display text-sm font-bold uppercase text-[#24212D]"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Try Another 30s Topic</span>
            </button>
          )}
        </div>
      </div>

      {/* Right: Feature Highlights & Confidence Diagnostic Scorecard */}
      <div className="flex flex-col gap-6 lg:col-span-5">
        {report ? (
          <div className="tactile-card-lg rounded-[28px] bg-white p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-3 py-0.5 font-display text-xs font-bold uppercase text-[#24212D]">
                Diagnostic Scorecard
              </span>
              <span className="font-display text-xs font-bold tabular-nums text-[#605C6A]">
                {report.durationSeconds}s Recorded
              </span>
            </div>

            <div className="mt-4 rounded-2xl border-2 border-[var(--outline-color)] bg-[#E7DEFF] p-4">
              <p className="font-display text-xs font-bold uppercase tracking-wider text-[#605C6A]">
                Estimated Confidence Signal
              </p>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="font-display text-2xl font-bold text-[#24212D]">
                  {report.estimatedConfidenceLabel}
                </span>
                <span className="font-display text-2xl font-bold tabular-nums text-[#7554E8]">
                  {report.estimatedConfidenceScore}/100
                </span>
              </div>
              <p className="mt-1 text-[11px] text-[#605C6A]">
                Estimate derived from measured vocal presence, energy, and pacing.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border-2 border-[var(--outline-color)] bg-[#FFF9F0] p-3.5">
                <span className="block font-display text-[11px] font-bold uppercase text-[#605C6A]">
                  Vocal Activity (Measured)
                </span>
                <span className="mt-1 block font-display text-xl font-bold tabular-nums text-[#24212D]">
                  {report.vocalActivityPct}%
                </span>
              </div>

              <div className="rounded-2xl border-2 border-[var(--outline-color)] bg-[#FFF9F0] p-3.5">
                <span className="block font-display text-[11px] font-bold uppercase text-[#605C6A]">
                  Avg Volume Energy
                </span>
                <span className="mt-1 block font-display text-xl font-bold tabular-nums text-[#24212D]">
                  {report.avgEnergyScore}/100
                </span>
              </div>

              <div className="rounded-2xl border-2 border-[var(--outline-color)] bg-[#FFF9F0] p-3.5">
                <span className="block font-display text-[11px] font-bold uppercase text-[#605C6A]">
                  Speaking Speed
                </span>
                <span className="mt-1 block font-display text-xl font-bold tabular-nums text-[#24212D]">
                  {report.wpm !== null ? `${report.wpm} WPM` : "N/A"}
                </span>
              </div>

              <div className="rounded-2xl border-2 border-[var(--outline-color)] bg-[#FFF9F0] p-3.5">
                <span className="block font-display text-[11px] font-bold uppercase text-[#605C6A]">
                  Filler Words
                </span>
                <span className="mt-1 block font-display text-xl font-bold tabular-nums text-[#24212D]">
                  {report.fillerCount !== null ? report.fillerCount : "N/A"}
                </span>
              </div>
            </div>

            {!report.transcriptAvailable && (
              <p className="mt-3 text-xs text-[#605C6A]">
                Note: Live speech-to-text transcription was unavailable or no words were detected by your browser, so WPM and filler-word counts are marked N/A rather than estimated.
              </p>
            )}
          </div>
        ) : (
          <div className="tactile-card rounded-[28px] bg-white p-6 sm:p-7">
            <h3 className="font-display text-xl font-bold uppercase text-[#24212D]">
              How the 30s Booth Works
            </h3>
            <div className="mt-4 space-y-3.5">
              <div className="rounded-2xl border-2 border-[var(--outline-color)] bg-[#FFF9F0] p-4">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-[#24212D]">
                  <Activity className="h-4 w-4 text-[#7554E8]" aria-hidden="true" />
                  <span>Real-Time Waveform</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#605C6A]">
                  Watch your vocal frequency paint neon visual waves live as you speak into your mic.
                </p>
              </div>

              <div className="rounded-2xl border-2 border-[var(--outline-color)] bg-[#FFF9F0] p-4">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-[#24212D]">
                  <Gauge className="h-4 w-4 text-[#7554E8]" aria-hidden="true" />
                  <span>Diagnostic Metrics</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#605C6A]">
                  Track your filler words, speed (WPM), vocal presence, and estimated confidence level.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="tactile-card rounded-[28px] bg-[#FFC6D9] p-6 sm:p-7">
          <h3 className="font-display text-xl font-bold text-[#24212D]">
            Take It To a Live Fluency Room
          </h3>
          <p className="mt-2 text-sm text-[#24212D]/85">
            Ready to test your 30-second energy with real peers? Jump into a 100% free weekly Fluency batch.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={AUTHENTIC_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#7554E8] px-5 py-2.5 font-display text-xs font-bold uppercase text-white"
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
  );
}
