"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  MessageCircle,
  ExternalLink,
  ChevronDown,
  ArrowRight,
  Sun,
  Moon,
} from "lucide-react";
import { NAV_GROUPS, AUTHENTIC_LINKS } from "@/data/navigation";
import { usePlayground } from "@/components/shared/PlaygroundContext";
import { useTheme } from "@/components/shared/ThemeProvider";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const { openJoinModal } = usePlayground();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isGroupActive = (groupHref: string, children?: { href: string }[]) => {
    if (groupHref === "/") return pathname === "/";
    if (pathname.startsWith(groupHref)) return true;
    return Boolean(
      children?.some((c) => {
        const clean = c.href.split("#")[0];
        return clean && clean !== "/" && pathname.startsWith(clean);
      })
    );
  };

  return (
    <>
      <header className="sticky top-3 z-40 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="tactile-nav flex items-center justify-between gap-3 rounded-full bg-[var(--bg-nav)] px-4 py-2.5 sm:px-6"
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7554E8]"
          >
            <div className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-[var(--outline-color)] bg-[#FFF9F0]">
              <Image
                src="/assets/images/logo.png"
                alt="InteractUp logo"
                fill
                sizes="36px"
                className="object-contain p-0.5"
              />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
              Interact<span className="text-[#7554E8] dark:text-[#CBBEFF]">Up</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_GROUPS.map((group) => {
              const active = isGroupActive(group.href, group.children);
              const isOpen = openDropdown === group.label;

              if (!group.children) {
                return (
                  <li key={group.label}>
                    <Link
                      href={group.href}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-display text-sm font-bold transition-colors ${
                        active
                          ? "border-2 border-[var(--outline-color)] bg-[#C9EF72] text-[#24212D]"
                          : "border-2 border-transparent text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] dark:hover:bg-[#363340]"
                      }`}
                    >
                      <span>{group.label}</span>
                    </Link>
                  </li>
                );
              }

              return (
                <li
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenDropdown((prev) =>
                        prev === group.label ? null : group.label
                      )
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-display text-sm font-bold transition-colors ${
                      active || isOpen
                        ? "border-2 border-[var(--outline-color)] bg-[#C9EF72] text-[#24212D]"
                        : "border-2 border-transparent text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] dark:hover:bg-[#363340]"
                    }`}
                  >
                    <span>{group.label}</span>
                    {group.badge && (
                      <span
                        className={`rounded-full border border-[var(--outline-color)] px-1.5 py-0.2 text-[10px] font-bold leading-tight ${
                          group.badge === "LIVE"
                            ? "bg-[var(--accent-orange)] text-[#24212D] dark:border-white dark:text-white"
                            : "bg-[#E7DEFF] text-[#24212D]"
                        }`}
                      >
                        {group.badge}
                      </span>
                    )}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2">
                      <div className="tactile-nav w-72 rounded-2xl bg-[var(--bg-elevated)] p-2">
                        {group.children.map((child) => {
                          const isChildActive = pathname === child.href;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              aria-current={isChildActive ? "page" : undefined}
                              onClick={() => setOpenDropdown(null)}
                              className={`group flex items-start justify-between gap-2 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[var(--accent-lime)] hover:text-[#24212D] dark:hover:bg-[#363340] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7554E8] dark:focus-visible:ring-white ${
                                isChildActive
                                  ? "dark:text-white"
                                  : "dark:text-[#D1CEDA] dark:hover:text-white dark:focus-visible:text-white"
                              }`}
                            >
                              <div>
                                <div className="flex items-center gap-2">
                                  <span
                                    className={`font-display text-sm font-bold group-hover:text-[#24212D] dark:group-hover:text-white dark:group-focus-visible:text-white ${
                                      isChildActive
                                        ? "text-[var(--text-primary)] dark:text-white"
                                        : "text-[var(--text-primary)] dark:text-[#D1CEDA]"
                                    }`}
                                  >
                                    {child.label}
                                  </span>
                                  {child.badge && (
                                    <span className="rounded-full border border-[var(--outline-color)] bg-[var(--accent-orange)] px-1.5 py-0.2 font-display text-[10px] font-bold text-[#24212D]">
                                      {child.badge}
                                    </span>
                                  )}
                                </div>
                                <p
                                  className={`mt-0.5 text-xs group-hover:text-[#24212D] dark:group-hover:text-white dark:group-focus-visible:text-white ${
                                    isChildActive
                                      ? "text-[var(--text-secondary)] dark:text-white"
                                      : "text-[var(--text-secondary)] dark:text-[#D1CEDA]"
                                  }`}
                                >
                                  {child.description}
                                </p>
                              </div>
                              <ArrowRight
                                className={`mt-0.5 h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:text-[#24212D] group-hover:opacity-100 group-focus-visible:opacity-100 dark:group-hover:text-white dark:group-focus-visible:text-white ${
                                  isChildActive
                                    ? "text-[var(--text-primary)] opacity-60 dark:text-white dark:opacity-100"
                                    : "text-[var(--text-primary)] opacity-60 dark:text-[#D1CEDA] dark:opacity-80"
                                }`}
                                aria-hidden="true"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme"
              }
              title={theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme"}
              className="tactile-btn inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[var(--accent-lime)]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => openJoinModal("Join the InteractUp Playground")}
              className="tactile-btn inline-flex items-center gap-1.5 rounded-full bg-[#7554E8] px-4 py-2 font-display text-xs font-bold uppercase tracking-wide text-white sm:px-5 sm:text-sm"
            >
              <span>JOIN US!</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open mobile navigation menu"
              aria-expanded={mobileOpen}
              className="tactile-btn inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--bg-page)] p-5 lg:hidden"
        >
          <div>
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-[var(--outline-color)] bg-[#FFF9F0]">
                  <Image
                    src="/assets/images/logo.png"
                    alt="InteractUp logo"
                    fill
                    sizes="40px"
                    className="object-contain p-0.5"
                  />
                </div>
                <span className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Interact<span className="text-[var(--accent-purple)]">Up</span>
                </span>
              </Link>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={
                    theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme"
                  }
                  className="tactile-btn flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-card)] text-[var(--text-primary)]"
                >
                  {theme === "dark" ? (
                    <Sun className="h-5 w-5 text-[var(--accent-lime)]" aria-hidden="true" />
                  ) : (
                    <Moon className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close mobile navigation"
                  className="tactile-btn flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-card)] text-[var(--text-primary)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              {NAV_GROUPS.map((group, idx) => {
                const active = isGroupActive(group.href, group.children);
                const dotColors = [
                  "bg-[var(--accent-lime)]",
                  "bg-[var(--accent-sky)]",
                  "bg-[var(--accent-orange)]",
                  "bg-[var(--accent-pink)]",
                  "bg-[var(--accent-purple)]",
                  "bg-[var(--bg-card)]",
                ];

                if (!group.children) {
                  return (
                    <Link
                      key={group.label}
                      href={group.href}
                      onClick={() => setMobileOpen(false)}
                      className={`tactile-card flex items-center justify-between rounded-2xl px-4 py-3 font-display text-lg font-bold ${
                        active
                          ? "bg-[var(--accent-lime)] text-[#24212D]"
                          : "bg-[var(--bg-card)] text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="flex items-center gap-3 leading-snug">
                        <span
                          className={`h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[var(--outline-color)] ${
                            dotColors[idx % dotColors.length]
                          }`}
                          aria-hidden="true"
                        />
                        <span>{group.label}</span>
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  );
                }

                const expanded = expandedMobileGroup === group.label;
                return (
                  <div
                    key={group.label}
                    className="tactile-card overflow-hidden rounded-2xl bg-[var(--bg-card)]"
                  >
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() =>
                        setExpandedMobileGroup((prev) =>
                          prev === group.label ? null : group.label
                        )
                      }
                      className={`flex w-full items-center justify-between px-4 py-3 font-display text-lg font-bold ${
                        active
                          ? "bg-[var(--accent-lime)] text-[#24212D]"
                          : "bg-[var(--bg-card)] text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="flex items-center gap-3 text-left leading-snug">
                        <span
                          className={`h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[var(--outline-color)] ${
                            dotColors[idx % dotColors.length]
                          }`}
                          aria-hidden="true"
                        />
                        <span>{group.label}</span>
                        {group.badge && (
                          <span
                            className={`shrink-0 rounded-full border border-[var(--outline-color)] bg-[var(--accent-orange)] px-2 py-0.5 text-[11px] font-bold text-[#24212D] ${
                              group.badge === "LIVE" ? "dark:border-white dark:text-white" : ""
                            }`}
                          >
                            {group.badge}
                          </span>
                        )}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 transition-transform ${
                          expanded ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {expanded && (
                      <div className="border-t-2 border-[var(--outline-color)] bg-[var(--bg-secondary)] p-2">
                        {group.children.map((child) => {
                          const isChildActive = pathname === child.href;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              aria-current={isChildActive ? "page" : undefined}
                              onClick={() => setMobileOpen(false)}
                              className={`flex items-center justify-between rounded-xl px-3 py-2.5 font-display text-sm font-bold transition-colors hover:bg-[var(--accent-lime)] hover:text-[#24212D] dark:hover:bg-[#363340] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7554E8] dark:focus-visible:ring-white ${
                                isChildActive
                                  ? "bg-[var(--accent-lime)] text-[#24212D] dark:bg-[#363340] dark:text-white"
                                  : "text-[var(--text-primary)] dark:text-[#D1CEDA] dark:hover:text-white dark:focus-visible:text-white"
                              }`}
                            >
                              <span className="flex items-center gap-2.5 leading-snug">
                                {isChildActive && (
                                  <span
                                    className="h-2 w-2 shrink-0 rounded-full bg-[#24212D] dark:bg-[#C9EF72]"
                                    aria-hidden="true"
                                  />
                                )}
                                <span>{child.label}</span>
                              </span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t-2 border-[var(--outline-color)] pt-5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openJoinModal("Join the InteractUp Playground");
              }}
              className="tactile-btn w-full rounded-full bg-[#7554E8] dark:bg-[#7554E8] px-5 py-3.5 font-display text-base font-bold text-white dark:text-[#FFF9F0]"
            >
              JOIN US!
            </button>
            <a
              href={AUTHENTIC_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-lime)] px-5 py-3 font-display text-sm font-bold text-[#24212D]"
            >
              <MessageCircle className="h-4 w-4" />
              Join Official WhatsApp
            </a>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={AUTHENTIC_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn flex items-center justify-center gap-1.5 rounded-full bg-[var(--accent-sky)] px-4 py-2.5 font-display text-sm font-bold text-[#24212D]"
              >
                LinkedIn <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={AUTHENTIC_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn flex items-center justify-center gap-1.5 rounded-full bg-[var(--accent-pink)] px-4 py-2.5 font-display text-sm font-bold text-[#24212D]"
              >
                Instagram <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
