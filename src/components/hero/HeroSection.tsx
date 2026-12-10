"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Users, ChevronLeft, ChevronRight } from "lucide-react";
import { HeroPlayground3D } from "./HeroPlayground3D";

const HERO_CAROUSEL_SLIDES = [
  {
    src: "/assets/initiatives/connect-circle.jpg",
    alt: "Students connecting at an InteractUp Connect Circle meetup",
  },
  {
    src: "/assets/initiatives/core-community.jpg",
    alt: "Campus events and student activities in Core Student Community",
  },
  {
    src: "/assets/initiatives/fluency.jpg",
    alt: "Public speaking and impromptu debate session at Fluency",
  },
  {
    src: "/assets/initiatives/blueprint-syndicate.jpg",
    alt: "Builders collaborating in Blueprint Syndicate hackathons and competitions",
  },
  {
    src: "/assets/initiatives/mind-nutrients.jpg",
    alt: "Peer-learning workshops at Mind Nutrients",
  },
  {
    src: "/assets/initiatives/professionals.jpg",
    alt: "Cross-industry networking session at InteractUp Professionals",
  },
  {
    src: "/assets/initiatives/theatre-group.jpg",
    alt: "Expressive stagecraft and student activities in Theatre Group",
  },
];

export function HeroSection() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setSlideIdx((prev) => (prev + 1) % HERO_CAROUSEL_SLIDES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setDirection(-1);
    setSlideIdx(
      (prev) => (prev - 1 + HERO_CAROUSEL_SLIDES.length) % HERO_CAROUSEL_SLIDES.length
    );
  };

  const goNext = () => {
    setDirection(1);
    setSlideIdx((prev) => (prev + 1) % HERO_CAROUSEL_SLIDES.length);
  };

  const currentSlide = HERO_CAROUSEL_SLIDES[slideIdx];
  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pt-8 pb-16 sm:px-6 sm:pt-12 sm:pb-20 lg:px-8 lg:pt-14 lg:pb-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        {/* Left: High-impact typographic stage */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-4 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#24212D] shadow-[2px_2px_0_var(--offset-shadow-color)] "
          >
            <span>PAN-INDIA ECOSYSTEM • 6,000+ MEMBERS • 45+ CAMPUSES</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="mt-6 font-display text-4xl font-bold uppercase leading-[1.03] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
          >
            HEY, YOU!
            <br />
            LET&apos;S MAKE
            <br />
            <span className="relative inline-block">
              <span className="relative z-10">SOME CONNECTIONS.</span>
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 -z-0 h-4 w-full bg-[#FFC6D9] dark:bg-[#7554E8]/60"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            Meet interesting people, discover exciting things and find your place in a community that&apos;s always moving. 100% free for students, professionals &amp; builders across every discipline.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/explore"
              className="tactile-btn inline-flex items-center gap-2.5 rounded-full bg-[#7554E8] px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wide text-white  sm:text-base"
            >
              <span>LET&apos;S EXPLORE</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/community"
              className="tactile-btn inline-flex items-center gap-2.5 rounded-full bg-[#C9EF72] px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wide text-[#24212D]  sm:text-base"
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>MEET THE COMMUNITY</span>
            </Link>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-medium text-[#605C6A] sm:text-sm">
            <span className="rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-1 font-display font-bold text-[#24212D]">
              Free Fluency Clubs
            </span>
            <span className="rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-1 font-display font-bold text-[#24212D]">
              45+ Campus Chapters
            </span>
            <span className="rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-1 font-display font-bold text-[#24212D]">
              Pan-India Live Projects
            </span>
          </div>
        </div>

        {/* Right: Interactive 3D & Sticker Playground Stage */}
        <div className="relative lg:col-span-6">
          <div className="tactile-card-lg relative min-h-[400px] overflow-hidden rounded-[28px] bg-[#DAF5FF] p-6 dark:bg-[#1F4287] sm:min-h-[470px]">
            <div className="bg-playground-dots pointer-events-none absolute inset-0 opacity-15" />

            {/* Three.js 3D geometric playground */}
            <div className="absolute inset-0">
              <HeroPlayground3D />
            </div>

            {/* Floating Speech Bubble 1 */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="tactile-card relative z-10 inline-flex items-center rounded-2xl bg-white px-4 py-2.5 text-xs font-bold text-[#24212D] -rotate-2 sm:text-sm"
            >
              <span>&ldquo;Wait, you&apos;re into Theatre &amp; AI too?!&rdquo;</span>
            </motion.div>

            {/* Floating Central Polaroid Carousel */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="tactile-card group relative z-10 mx-auto mt-8 w-64 rotate-2 rounded-2xl bg-white p-3 sm:w-72"
            >
              <div
                className="relative h-40 w-full overflow-hidden rounded-xl border-2 border-[var(--outline-color)] bg-[#F6F0E7] sm:h-44"
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0].clientX;
                  setIsPaused(true);
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current !== null) {
                    const dx = e.changedTouches[0].clientX - touchStartX.current;
                    if (dx > 40) goPrev();
                    else if (dx < -40) goNext();
                  }
                  touchStartX.current = null;
                  setIsPaused(false);
                }}
              >
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                  <motion.div
                    key={currentSlide.src}
                    custom={direction}
                    initial={{ x: direction > 0 ? "100%" : "-100%", opacity: 0.6 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: direction > 0 ? "-100%" : "100%", opacity: 0.6 }}
                    transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                    className="absolute inset-0 h-full w-full"
                  >
                    <Image
                      src={currentSlide.src}
                      alt={currentSlide.alt}
                      fill
                      sizes="288px"
                      className="h-full w-full object-cover object-center"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous community photo"
                  className="absolute left-2 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#24212D] bg-white/90 text-[#24212D] opacity-90 transition-opacity hover:bg-[#C9EF72] sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next community photo"
                  className="absolute right-2 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#24212D] bg-white/90 text-[#24212D] opacity-90 transition-opacity hover:bg-[#C9EF72] sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Pagination Indicators */}
              <div
                className="mt-2 flex items-center justify-center gap-1.5"
                role="tablist"
                aria-label="Hero gallery slides"
              >
                {HERO_CAROUSEL_SLIDES.map((slide, idx) => {
                  const active = idx === slideIdx;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show photo ${idx + 1} of ${HERO_CAROUSEL_SLIDES.length}`}
                      onClick={() => {
                        setDirection(idx > slideIdx ? 1 : -1);
                        setSlideIdx(idx);
                      }}
                      className={`h-2 rounded-full border border-[#24212D] transition-all ${
                        active ? "w-5 bg-[#7554E8]" : "w-2 bg-[#F6F0E7] hover:bg-[#C9EF72]"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="mt-2 flex items-center justify-between px-1">
                <span className="font-display text-sm font-bold text-[#24212D]">
                  Connect Circle Table
                </span>
                <span className="rounded-full border border-[var(--outline-color)] bg-[#C9EF72] px-2 py-0.5 font-display text-[11px] font-bold text-[#24212D]">
                  Say Hello!
                </span>
              </div>
            </motion.div>

            {/* Floating Smiley Sticker */}
            {/* Floating Accent Circle */}
            <motion.div
              animate={{ rotate: [-6, 6, -6] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="tactile-card absolute right-5 top-5 z-10 h-14 w-14 rounded-full bg-[#FF8057]  sm:h-16 sm:w-16"
              aria-hidden="true"
            />

            {/* Floating Bottom Sticker */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="tactile-card absolute bottom-5 left-5 z-10 flex items-center gap-2.5 rounded-full bg-[#FFC6D9] px-4 py-2 -rotate-1"
            >
              <div className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-[var(--outline-color)] bg-white">
                <Image
                  src="/assets/images/hologram_friends.png"
                  alt="Community avatar"
                  fill
                  sizes="28px"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <span className="font-display text-xs font-bold text-[#24212D]">
                13 Live Initiatives
              </span>
            </motion.div>

            {/* Quick action link */}
            <Link
              href="/find-your-circle"
              className="tactile-btn absolute right-5 bottom-5 z-10 rounded-full bg-[#7554E8] px-4 py-2 font-display text-xs font-bold text-white "
            >
              Find Your Circle →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
