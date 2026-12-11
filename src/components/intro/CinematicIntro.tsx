"use client";

import { useEffect, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const IntroUniverseCanvas = dynamic(
  () => import("./IntroUniverseCanvas").then((mod) => mod.IntroUniverseCanvas),
  { ssr: false }
);

const INTRO_STORAGE_KEY = "interactup_intro_seen_v1";

const BRAND_WORDS = [
  { text: "MEET.", color: "text-[#FFF9F0]" },
  { text: "CONNECT.", color: "text-[#C9EF72]" },
  { text: "EXPLORE.", color: "text-[#8CDDF5]" },
  { text: "EXPERIENCE.", color: "text-[#FFC6D9]" },
] as const;

export function CinematicIntro() {
  const [visible, setVisible] = useState(false);
  const [scene, setScene] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [exiting, setExiting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const finishIntro = useCallback(() => {
    setExiting(true);
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors in restricted contexts
    }
    window.setTimeout(() => {
      setVisible(false);
    }, 550);
  }, []);

  useEffect(() => {
    const updateViewport = () => setIsMobile(window.innerWidth < 640);
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      return;
    }

    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) return;

    const rafId = window.requestAnimationFrame(() => {
      setVisible(true);
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors
      }
    });

    const t2 = window.setTimeout(() => setScene(2), 1200);
    const t3 = window.setTimeout(() => setScene(3), 2500);
    const t4 = window.setTimeout(() => setScene(4), 3700);
    const t5 = window.setTimeout(() => setScene(5), 5400);
    const tEnd = window.setTimeout(() => finishIntro(), 6100);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(t5);
      window.clearTimeout(tEnd);
    };
  }, [finishIntro]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishIntro();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, finishIntro]);

  if (!visible) return null;

  // Safe orbital offsets outside the central logo + brand name + tagline zone
  const posTopLeft =
    scene === 2
      ? { opacity: 1, x: isMobile ? -110 : -200, y: isMobile ? -136 : -140, scale: isMobile ? 0.84 : 1, rotate: -10 }
      : scene === 3
      ? { opacity: 1, x: isMobile ? -96 : -172, y: isMobile ? -126 : -124, scale: isMobile ? 0.88 : 1.04, rotate: 5 }
      : scene >= 4
      ? { opacity: 0.85, x: isMobile ? -116 : -215, y: isMobile ? -144 : -150, scale: isMobile ? 0.8 : 0.92, rotate: -6 }
      : { opacity: 0, x: isMobile ? -140 : -245, y: isMobile ? -160 : -170, scale: 0.6 };

  const posTopRight =
    scene === 2
      ? { opacity: 1, x: isMobile ? 110 : 200, y: isMobile ? -136 : -140, scale: isMobile ? 0.84 : 1, rotate: 10 }
      : scene === 3
      ? { opacity: 1, x: isMobile ? 96 : 172, y: isMobile ? -126 : -124, scale: isMobile ? 0.88 : 1.04, rotate: -4 }
      : scene >= 4
      ? { opacity: 0.85, x: isMobile ? 116 : 215, y: isMobile ? -144 : -150, scale: isMobile ? 0.8 : 0.92, rotate: 8 }
      : { opacity: 0, x: isMobile ? 140 : 245, y: isMobile ? -160 : -170, scale: 0.6 };

  const posBottomLeft =
    scene === 2
      ? { opacity: 1, x: isMobile ? -110 : -200, y: isMobile ? 136 : 140, scale: isMobile ? 0.84 : 1, rotate: -6 }
      : scene === 3
      ? { opacity: 1, x: isMobile ? -96 : -172, y: isMobile ? 126 : 124, scale: isMobile ? 0.88 : 1.04, rotate: 3 }
      : scene >= 4
      ? { opacity: 0.85, x: isMobile ? -116 : -215, y: isMobile ? 144 : 150, scale: isMobile ? 0.8 : 0.92, rotate: -8 }
      : { opacity: 0, x: isMobile ? -140 : -245, y: isMobile ? 160 : 170, scale: 0.6 };

  const posBottomRight =
    scene === 2
      ? { opacity: 1, x: isMobile ? 110 : 200, y: isMobile ? 136 : 140, scale: isMobile ? 0.84 : 1, rotate: 12 }
      : scene === 3
      ? { opacity: 1, x: isMobile ? 96 : 172, y: isMobile ? 126 : 124, scale: isMobile ? 0.88 : 1.04, rotate: -6 }
      : scene >= 4
      ? { opacity: 0.85, x: isMobile ? 116 : 215, y: isMobile ? 144 : 150, scale: isMobile ? 0.8 : 0.92, rotate: 8 }
      : { opacity: 0, x: isMobile ? 140 : 245, y: isMobile ? 160 : 170, scale: 0.6 };

  return (
    <AnimatePresence>
      <motion.div
        role="region"
        aria-label="InteractUp introductory animation"
        initial={{ opacity: 1 }}
        animate={exiting ? { opacity: 0, scale: 1.04 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[110] flex items-center justify-center overflow-hidden bg-[#170F2E]"
      >
        {/* Rich Purple Atmospheric Spotlight & Depth Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#6A3FD6_0%,_#351B70_45%,_#150D29_100%)]"
        />

        {/* Lazy-loaded Three.js 3D Particles (Desktop only) */}
        <IntroUniverseCanvas />

        {/* Outer Orbital Rings (Strictly behind doodles & central stage) */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{
            opacity: scene >= 2 && scene <= 4 ? 0.45 : 0,
            scale: scene === 3 ? 1 : scene >= 4 ? 1.12 : 0.88,
            rotate: scene * 25,
          }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="pointer-events-none absolute z-0 h-[310px] w-[310px] rounded-full border border-dashed border-[#C9EF72]/45 sm:h-[440px] sm:w-[440px]"
        />
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.65 }}
          animate={{
            opacity: scene === 3 ? 0.35 : 0,
            scale: scene === 3 ? 1.1 : 0.85,
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="pointer-events-none absolute z-0 hidden h-[560px] w-[560px] rounded-full border border-[#8CDDF5]/35 sm:block"
        />

        {/* Outer Orbital Connecting Arcs (Scene 3 — never cross center logo or text) */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 600 420"
          initial={{ opacity: 0 }}
          animate={{ opacity: scene === 3 ? 0.65 : 0 }}
          transition={{ duration: 0.5 }}
          className="pointer-events-none absolute z-0 h-[340px] w-[340px] sm:h-[420px] sm:w-[600px]"
        >
          {/* Top outer arc: Top-Left <-> Top-Right */}
          <motion.path
            d="M 128 86 Q 300 18 472 86"
            stroke="#C9EF72"
            strokeWidth="1.75"
            strokeDasharray="6 6"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: scene >= 3 ? 1 : 0 }}
            transition={{ duration: 0.6 }}
          />
          {/* Right outer arc: Top-Right <-> Mid-Right <-> Bottom-Right */}
          <motion.path
            d="M 472 86 Q 555 210 472 334"
            stroke="#8CDDF5"
            strokeWidth="1.75"
            strokeDasharray="6 6"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: scene >= 3 ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          />
          {/* Bottom outer arc: Bottom-Right <-> Bottom-Left */}
          <motion.path
            d="M 472 334 Q 300 402 128 334"
            stroke="#FFC6D9"
            strokeWidth="1.75"
            strokeDasharray="6 6"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: scene >= 3 ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
          />
          {/* Left outer arc: Bottom-Left <-> Mid-Left <-> Top-Left */}
          <motion.path
            d="M 128 334 Q 45 210 128 86"
            stroke="#FF8057"
            strokeWidth="1.75"
            strokeDasharray="6 6"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: scene >= 3 ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </motion.svg>

        {/* Floating Colourful Community Doodles (Orbital Perimeter, Bounded Float) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {/* Smiley Sticker (Top-Left) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={posTopLeft}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              animate={{ y: [0, -4, 0, 4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="drop-shadow-[3px_3px_0_#150D29]"
            >
              <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="27" fill="#FFE66D" stroke="#24212D" strokeWidth="3" />
                <circle cx="23" cy="26" r="3" fill="#24212D" />
                <circle cx="41" cy="26" r="3" fill="#24212D" />
                <path
                  d="M21 36.5C24 43.5 40 43.5 43 36.5"
                  stroke="#24212D"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
          </motion.div>

          {/* Speech Bubble "HEY!" (Top-Right) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={posTopRight}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              animate={{ y: [0, 4, 0, -4, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              className="drop-shadow-[3px_3px_0_#150D29]"
            >
              <svg width="64" height="48" viewBox="0 0 72 54" fill="none">
                <path
                  d="M12 6H60C64.4 6 68 9.6 68 14V32C68 36.4 64.4 40 60 40H26L14 49V40H12C7.6 40 4 36.4 4 32V14C4 9.6 7.6 6 12 6Z"
                  fill="#8CDDF5"
                  stroke="#24212D"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M18 18V28M18 23H26M26 18V28M34 18V28M34 18H40M34 23H39M34 28H40M47 18L50 23L53 18M50 23V28"
                  stroke="#24212D"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </motion.div>

          {/* Two Friends Waving (Bottom-Left) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={posBottomLeft}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              animate={{ y: [0, -4, 0, 4, 0] }}
              transition={{ duration: 5.1, repeat: Infinity, ease: "easeInOut" }}
              className="drop-shadow-[3px_3px_0_#150D29]"
            >
              <svg width="68" height="52" viewBox="0 0 76 58" fill="none">
                <rect x="3" y="4" width="70" height="48" rx="24" fill="#C9EF72" stroke="#24212D" strokeWidth="3" />
                <circle cx="25" cy="21" r="7" fill="#FFF9F0" stroke="#24212D" strokeWidth="2.4" />
                <path d="M14 41C14.5 34.5 19 31 25 31C31 31 35.5 34.5 36 41" fill="#7554E8" stroke="#24212D" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="51" cy="21" r="7" fill="#FFF9F0" stroke="#24212D" strokeWidth="2.4" />
                <path d="M40 41C40.5 34.5 45 31 51 31C57 31 61.5 34.5 62 41" fill="#FF8057" stroke="#24212D" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </motion.div>
          </motion.div>

          {/* Pink Heart Sticker (Bottom-Right) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={posBottomRight}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              animate={{ y: [0, 4, 0, -4, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
              className="drop-shadow-[3px_3px_0_#150D29]"
            >
              <svg width="48" height="46" viewBox="0 0 54 50" fill="none">
                <path
                  d="M27 45C27 45 6 32.5 5.5 17.5C5.1 9.5 11.5 4.5 18 5C22.3 5.3 25.4 8 27 11.2C28.6 8 31.7 5.3 36 5C42.5 4.5 48.9 9.5 48.5 17.5C48 32.5 27 45 27 45Z"
                  fill="#FFC6D9"
                  stroke="#24212D"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </motion.div>

          {/* Desktop-only Extra Doodles (Mid-Left High-five & Mid-Right Star) */}
          <motion.div
            initial={{ opacity: 0, x: -290, y: 0, scale: 0.6 }}
            animate={
              scene >= 2 && scene <= 4
                ? { opacity: 1, x: scene === 3 ? -225 : -260, y: 0, scale: 1, rotate: -10 }
                : { opacity: 0, x: -290, y: 0, scale: 0.6 }
            }
            transition={{ duration: 0.8 }}
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 sm:block"
          >
            <motion.div
              animate={{ y: [0, -5, 0, 5, 0] }}
              transition={{ duration: 4.9, repeat: Infinity, ease: "easeInOut" }}
              className="drop-shadow-[3px_3px_0_#150D29]"
            >
              <svg width="50" height="50" viewBox="0 0 58 58" fill="none">
                <circle cx="29" cy="29" r="24" fill="#FF8057" stroke="#24212D" strokeWidth="3" />
                <path
                  d="M22 39V27C22 25.5 23 24.5 24.5 24.5C26 24.5 27 25.5 27 27V23C27 21.5 28 20.5 29.5 20.5C31 20.5 32 21.5 32 23V25C32 23.5 33 22.5 34.5 22.5C36 22.5 37 23.5 37 25V34C37 38.5 33.5 42 29 42C25 42 22 40.5 22 39Z"
                  fill="#FFF9F0"
                  stroke="#24212D"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 290, y: 0, scale: 0.6 }}
            animate={
              scene >= 2 && scene <= 4
                ? { opacity: 1, x: scene === 3 ? 225 : 260, y: 0, scale: 1, rotate: 12 }
                : { opacity: 0, x: 290, y: 0, scale: 0.6 }
            }
            transition={{ duration: 0.8 }}
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 sm:block"
          >
            <motion.div
              animate={{ y: [0, 5, 0, -5, 0] }}
              transition={{ duration: 4.7, repeat: Infinity, ease: "easeInOut" }}
              className="drop-shadow-[3px_3px_0_#150D29]"
            >
              <svg width="48" height="48" viewBox="0 0 56 56" fill="none">
                <path
                  d="M28 4L34.5 18.5L50.5 20.5L38.5 31.5L41.8 47.5L28 39.5L14.2 47.5L17.5 31.5L5.5 20.5L21.5 18.5L28 4Z"
                  fill="#7554E8"
                  stroke="#24212D"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <circle cx="24" cy="26" r="2" fill="#FFFFFF" />
                <circle cx="32" cy="26" r="2" fill="#FFFFFF" />
              </svg>
            </motion.div>
          </motion.div>
        </div>

        {/* Center Stage: Brand Logo & Kinetic Brand Message */}
        <div className="relative z-20 flex flex-col items-center px-6 text-center">
          {/* Scene 1–3 & 5: InteractUp Logo Emblem (Mathematically Perfect Circle) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.72, y: 12 }}
            animate={
              scene === 4
                ? { opacity: 0.2, scale: 0.75, y: -36 }
                : scene === 5
                ? { opacity: 1, scale: 1.08, y: 0 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="relative aspect-square h-24 w-24 shrink-0 overflow-hidden rounded-full border-[3px] border-[#C9EF72] bg-[#FFF9F0] p-3 shadow-[0_0_50px_rgba(117,84,232,0.7)] sm:h-28 sm:w-28">
              <div className="relative h-full w-full overflow-hidden rounded-full">
                <Image
                  src="/assets/images/logo.png"
                  alt="InteractUp"
                  fill
                  sizes="96px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
            <p className="mt-4 font-display text-2xl font-bold tracking-tight text-[#FFF9F0] sm:text-3xl">
              Interact<span className="text-[#C9EF72]">Up</span>
            </p>
            {scene <= 3 && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 0.85, y: 0 }}
                className="mt-1.5 font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#D1CEDA]"
              >
                {scene === 1 && "Entering the playground"}
                {scene === 2 && "Where people & ideas meet"}
                {scene === 3 && "Every interaction brings us closer"}
              </motion.p>
            )}
          </motion.div>

          {/* Scene 4: MEET. CONNECT. EXPLORE. EXPERIENCE. */}
          <AnimatePresence>
            {scene === 4 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-6">
                  {BRAND_WORDS.map((word, idx) => (
                    <motion.span
                      key={word.text}
                      initial={{ opacity: 0, y: 18, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.35,
                        delay: idx * 0.32,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`font-display text-3xl font-bold uppercase tracking-tight sm:text-5xl ${word.color}`}
                    >
                      {word.text}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Accessible Skip Intro Button */}
        <button
          type="button"
          onClick={finishIntro}
          className="tactile-btn fixed bottom-6 left-1/2 z-30 -translate-x-1/2 rounded-full border-2 border-[#FFF9F0]/60 bg-[#24212D]/90 px-5 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#FFF9F0] backdrop-blur-xs transition-colors hover:border-[#C9EF72] hover:bg-[#7554E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9EF72]"
        >
          Skip Intro
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
