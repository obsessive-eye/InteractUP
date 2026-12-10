"use client";

import Link from "next/link";
import Image from "next/image";
import { MessageCircle, ExternalLink, Sparkles } from "lucide-react";
import { AUTHENTIC_LINKS } from "@/data/navigation";
import { usePlayground } from "@/components/shared/PlaygroundContext";

export function Footer() {
  const { openJoinModal } = usePlayground();

  return (
    <footer className="border-t-2 border-[var(--outline-color)] bg-[#24212D] text-[#FFF9F0] dark:bg-[#1D1A26]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-[#FFF9F0] bg-[#FFF9F0]">
                <Image
                  src="/assets/images/logo.png"
                  alt="InteractUp logo"
                  fill
                  sizes="40px"
                  className="object-contain p-0.5"
                />
              </div>
              <span className="font-display text-2xl font-bold text-white">
                Interact<span className="text-[#C9EF72]">Up</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#E7E2D9]">
              A 100% free, inclusive community ecosystem built for students across every discipline, working professionals, and aspiring founders.
            </p>
            <button
              type="button"
              onClick={() => openJoinModal("Grab Your Playground Pass")}
              className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[var(--accent-lime)] px-5 py-2.5 font-display text-sm font-bold text-[#24212D] dark:border-[var(--outline-color)] dark:bg-[#C9EF72] dark:text-[#16141C]"
            >
              <Sparkles className="h-4 w-4" />
              JOIN INTERACTUP
            </button>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#8CDDF5]">
              Explore &amp; Experiences
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E7E2D9]">
              <li>
                <Link href="/explore" className="hover:text-[#C9EF72] hover:underline">
                  Explore Playground
                </Link>
              </li>
              <li>
                <Link href="/immersion" className="hover:text-[#C9EF72] hover:underline">
                  University Immersion
                </Link>
              </li>
              <li>
                <Link href="/find-your-circle" className="hover:text-[#C9EF72] hover:underline">
                  Circle Matches
                </Link>
              </li>
              <li>
                <Link href="/speak-booth" className="hover:text-[#C9EF72] hover:underline">
                  Speak Booth
                </Link>
              </li>
              <li>
                <Link href="/streak-arena" className="hover:text-[#C9EF72] hover:underline">
                  Streak Arena
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#C9EF72] hover:underline">
                  Events &amp; Announcements
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FFC6D9]">
              Initiatives &amp; Network
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E7E2D9]">
              <li>
                <Link href="/initiatives" className="hover:text-[#C9EF72] hover:underline">
                  All 13 Initiatives
                </Link>
              </li>
              <li>
                <Link href="/initiatives/mind-nutrients" className="hover:text-[#C9EF72] hover:underline">
                  Mind Nutrients
                </Link>
              </li>
              <li>
                <Link href="/startup-launchpad" className="hover:text-[#C9EF72] hover:underline">
                  Start Up Launchpad
                </Link>
              </li>
              <li>
                <Link href="/about#committee" className="hover:text-[#C9EF72] hover:underline">
                  National Core Committee
                </Link>
              </li>
              <li>
                <Link href="/colleges" className="hover:text-[#C9EF72] hover:underline">
                  College Partnerships
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-[#C9EF72] hover:underline">
                  Companies &amp; Impacts
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FF8057]">
              Say Hello
            </h3>
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={AUTHENTIC_LINKS.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#E7E2D9] hover:text-[#C9EF72]"
              >
                <MessageCircle className="h-4 w-4 text-[#C9EF72]" />
                Official WhatsApp Community
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={AUTHENTIC_LINKS.whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#E7E2D9] hover:text-[#C9EF72]"
              >
                <MessageCircle className="h-4 w-4 text-[#8CDDF5]" />
                Chat on WhatsApp (+91 83838 48516)
              </a>
              <a
                href={AUTHENTIC_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#E7E2D9] hover:text-[#8CDDF5]"
              >
                LinkedIn — /company/interactup
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={AUTHENTIC_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#E7E2D9] hover:text-[#FFC6D9]"
              >
                Instagram — @interactup
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#E7E2D9]/80 sm:flex-row sm:items-center">
          <p>© 2026 InteractUp Community. Created for students, professionals, and builders.</p>
          <p className="font-display font-bold text-[#C9EF72]">
            MEET. CONNECT. EXPLORE. EXPERIENCE.
          </p>
        </div>
      </div>
    </footer>
  );
}
