"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface DoodleItemProps {
  id: string;
  positionClass: string;
  baseRotate: number;
  floatDuration: number;
  floatDelay: number;
  strength?: number;
  hideOnMobile?: boolean;
  mousePos: { x: number; y: number } | null;
  containerRect: DOMRect | null;
  reducedMotion: boolean;
  isFinePointer: boolean;
  children: React.ReactNode;
}

function InteractiveDoodle({
  positionClass,
  baseRotate,
  floatDuration,
  floatDelay,
  strength = 26,
  hideOnMobile = false,
  mousePos,
  containerRect,
  reducedMotion,
  isFinePointer,
  children,
}: DoodleItemProps) {
  const ref = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRot = useMotionValue(baseRotate);

  const springConfig = { stiffness: 120, damping: 16, mass: 0.75 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);
  const rotate = useSpring(rawRot, springConfig);

  useEffect(() => {
    if (reducedMotion || !isFinePointer || !mousePos || !containerRect || !ref.current) {
      rawX.set(0);
      rawY.set(0);
      rawRot.set(baseRotate);
      return;
    }

    const elRect = ref.current.getBoundingClientRect();
    const elCenterX = elRect.left - containerRect.left + elRect.width / 2 - rawX.get();
    const elCenterY = elRect.top - containerRect.top + elRect.height / 2 - rawY.get();

    const dx = mousePos.x - elCenterX;
    const dy = mousePos.y - elCenterY;
    const dist = Math.hypot(dx, dy);
    const radius = 260;

    if (dist > 0 && dist < radius) {
      const pull = Math.pow(1 - dist / radius, 1.25) * strength;
      rawX.set((dx / dist) * pull);
      rawY.set((dy / dist) * pull);
      rawRot.set(baseRotate + (dx / radius) * 10);
    } else {
      rawX.set(0);
      rawY.set(0);
      rawRot.set(baseRotate);
    }
  }, [
    mousePos,
    containerRect,
    reducedMotion,
    isFinePointer,
    baseRotate,
    strength,
    rawX,
    rawY,
    rawRot,
  ]);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      style={{ x, y, rotate }}
      className={`pointer-events-none absolute z-10 select-none ${positionClass} ${
        hideOnMobile ? "hidden sm:block" : ""
      }`}
    >
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, -6, 0, 4, 0],
                rotate: [0, 2.5, 0, -2.5, 0],
              }
        }
        transition={
          reducedMotion
            ? undefined
            : {
                duration: floatDuration,
                delay: floatDelay,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        className="drop-shadow-[2.5px_2.5px_0_#24212D] dark:drop-shadow-[2.5px_2.5px_0_#17151F]"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

interface HeroDoodlesProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function HeroDoodles({ containerRef }: HeroDoodlesProps) {
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const [containerRect, setContainerRect] = useState<DOMRect | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: fine)");

    const updatePrefs = () => {
      setReducedMotion(motionQuery.matches);
      setIsFinePointer(pointerQuery.matches);
    };

    updatePrefs();
    motionQuery.addEventListener("change", updatePrefs);
    pointerQuery.addEventListener("change", updatePrefs);
    return () => {
      motionQuery.removeEventListener("change", updatePrefs);
      pointerQuery.removeEventListener("change", updatePrefs);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion || !isFinePointer) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      setContainerRect(rect);
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    const handleLeave = () => {
      setMousePos(null);
    };

    el.addEventListener("mousemove", handleMove, { passive: true });
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [containerRef, reducedMotion, isFinePointer]);

  const shared = {
    mousePos,
    containerRect,
    reducedMotion,
    isFinePointer,
  };

  return (
    <>
      {/* Top-Right: Happy Smiley Face Sticker */}
      <InteractiveDoodle
        id="smiley"
        positionClass="right-4 top-4 sm:right-6 sm:top-5"
        baseRotate={8}
        floatDuration={5.2}
        floatDelay={0}
        strength={28}
        {...shared}
      >
        <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
          <path
            d="M32 5C47.5 4.2 59.4 16.3 59 31.8C58.6 47.4 46.8 59.5 31.6 59C16.2 58.5 4.5 46.8 5 31.4C5.5 16.2 16.9 5.8 32 5Z"
            fill="#FFE66D"
            stroke="#24212D"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="23" cy="26" r="3" fill="#24212D" />
          <circle cx="41" cy="26" r="3" fill="#24212D" />
          <circle cx="17.5" cy="33" r="3.5" fill="#FF8057" opacity="0.7" />
          <circle cx="46.5" cy="33" r="3.5" fill="#FF8057" opacity="0.7" />
          <path
            d="M21 36.5C24 43.5 40 43.5 43 36.5"
            stroke="#24212D"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </InteractiveDoodle>

      {/* Upper-Left (below speech bubble): Pink Heart Sticker */}
      <InteractiveDoodle
        id="heart"
        positionClass="left-4 top-24 sm:left-6 sm:top-24"
        baseRotate={-12}
        floatDuration={4.6}
        floatDelay={0.5}
        strength={24}
        {...shared}
      >
        <svg width="46" height="44" viewBox="0 0 54 50" fill="none">
          <path
            d="M27 45C27 45 6 32.5 5.5 17.5C5.1 9.5 11.5 4.5 18 5C22.3 5.3 25.4 8 27 11.2C28.6 8 31.7 5.3 36 5C42.5 4.5 48.9 9.5 48.5 17.5C48 32.5 27 45 27 45Z"
            fill="#FFC6D9"
            stroke="#24212D"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M14 14C14.8 11.5 17 10.2 19 10"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </InteractiveDoodle>

      {/* Mid-Left: Two Friends Waving Sticker */}
      <InteractiveDoodle
        id="friends-waving"
        positionClass="left-3 top-48 sm:left-5 sm:top-48"
        baseRotate={-6}
        floatDuration={5.8}
        floatDelay={0.9}
        strength={30}
        hideOnMobile
        {...shared}
      >
        <svg width="68" height="52" viewBox="0 0 76 58" fill="none">
          <rect
            x="3"
            y="4"
            width="70"
            height="48"
            rx="24"
            fill="#C9EF72"
            stroke="#24212D"
            strokeWidth="3"
          />
          {/* Left person */}
          <circle cx="25" cy="21" r="7" fill="#FFF9F0" stroke="#24212D" strokeWidth="2.4" />
          <path
            d="M14 41C14.5 34.5 19 31 25 31C31 31 35.5 34.5 36 41"
            fill="#7554E8"
            stroke="#24212D"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Waving arm */}
          <path
            d="M14 33L9 25"
            stroke="#24212D"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Right person */}
          <circle cx="51" cy="21" r="7" fill="#FFF9F0" stroke="#24212D" strokeWidth="2.4" />
          <path
            d="M40 41C40.5 34.5 45 31 51 31C57 31 61.5 34.5 62 41"
            fill="#FF8057"
            stroke="#24212D"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Little wave arcs */}
          <path
            d="M36 16C37.5 14 39.5 14 41 16"
            stroke="#24212D"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </InteractiveDoodle>

      {/* Mid-Right: Mini Speech Bubble "HEY!" */}
      <InteractiveDoodle
        id="hey-bubble"
        positionClass="right-3 top-28 sm:right-5 sm:top-28"
        baseRotate={7}
        floatDuration={4.8}
        floatDelay={0.3}
        strength={24}
        hideOnMobile
        {...shared}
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
      </InteractiveDoodle>

      {/* Lower-Right (above Find Your Circle): Purple Star Sticker */}
      <InteractiveDoodle
        id="star"
        positionClass="right-4 bottom-20 sm:right-7 sm:bottom-20"
        baseRotate={-10}
        floatDuration={5.4}
        floatDelay={0.7}
        strength={26}
        {...shared}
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
          <path
            d="M24 31C26 33.5 30 33.5 32 31"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </InteractiveDoodle>

      {/* Mid-Right Lower: High-Five / Thumbs-Up Coral Badge */}
      <InteractiveDoodle
        id="celebrate"
        positionClass="right-2 top-56 sm:right-4 sm:top-52"
        baseRotate={11}
        floatDuration={5.0}
        floatDelay={1.1}
        strength={25}
        hideOnMobile
        {...shared}
      >
        <svg width="52" height="52" viewBox="0 0 58 58" fill="none">
          <circle
            cx="29"
            cy="29"
            r="24"
            fill="#FF8057"
            stroke="#24212D"
            strokeWidth="3"
          />
          {/* Sparkle / High-five rays */}
          <path
            d="M29 12V16M18 17L21 20M40 17L37 20"
            stroke="#24212D"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Hand */}
          <path
            d="M22 39V27C22 25.5 23 24.5 24.5 24.5C26 24.5 27 25.5 27 27V23C27 21.5 28 20.5 29.5 20.5C31 20.5 32 21.5 32 23V25C32 23.5 33 22.5 34.5 22.5C36 22.5 37 23.5 37 25V34C37 38.5 33.5 42 29 42C25 42 22 40.5 22 39Z"
            fill="#FFF9F0"
            stroke="#24212D"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      </InteractiveDoodle>

      {/* Lower-Left (above 13 Live Initiatives): Hand-drawn Arrow & Sparkle */}
      <InteractiveDoodle
        id="arrow-doodle"
        positionClass="left-6 bottom-20 sm:left-9 sm:bottom-20"
        baseRotate={-8}
        floatDuration={4.4}
        floatDelay={0.4}
        strength={20}
        hideOnMobile
        {...shared}
      >
        <svg
          width="48"
          height="42"
          viewBox="0 0 54 46"
          fill="none"
          className="text-[#24212D] dark:text-[#FFF9F0]"
        >
          <path
            d="M6 34C13 22 27 16 42 18"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="5 5"
          />
          <path
            d="M34 11L44 18L35 26"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </InteractiveDoodle>
    </>
  );
}
