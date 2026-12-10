"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, ExternalLink } from "lucide-react";
import { AUTHENTIC_LINKS } from "@/data/navigation";

const ROLES = ["Student Lead", "Faculty Coordinator", "Club President"] as const;

const BENEFITS = [
  {
    title: "Verified Campus Visibility",
    desc: "Connect your campus with InteractUp's pan-India student ecosystem across 45+ colleges.",
    bg: "bg-[var(--tile-sky-bg)] text-[var(--tile-sky-text)]",
  },
  {
    title: "Live Industry Projects",
    desc: "Give students hands-on exposure to mystery audits, market research, and corporate execution.",
    bg: "bg-[#E7DEFF]",
  },
  {
    title: "Curated Internships",
    desc: "Unlock internship, freelancing, and volunteering pathways across Engineering, Law, Medical & Management.",
    bg: "bg-[#C9EF72]",
  },
  {
    title: "International Delegations",
    desc: "Open monthly InteractUp International summit and cross-border delegate opportunities for your students.",
    bg: "bg-[#FFC6D9]",
  },
];

export default function CollegesPage() {
  const [role, setRole] = useState<string>("Student Lead");
  const [campusName, setCampusName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pb-16">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#8CDDF5] px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#24212D]">
          45+ Campus Chapters &amp; Reach
        </span>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
          YOUR CAMPUS IS PART OF SOMETHING BIGGER.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          Partner with our National Committees to bring verified campus visibility, student-support R&amp;D, live industry projects, curated internships, and international delegation pathways directly to students across every academic stream.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#chapter-inquiry"
            className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#7554E8]  px-7 py-3.5 font-display text-sm font-bold uppercase text-white"
          >
            START A CAMPUS CHAPTER →
          </a>
          <a
            href={AUTHENTIC_LINKS.collegeForm}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-display text-sm font-bold text-[#24212D]"
          >
            <span>Open Official Partner Form</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* What Partner Colleges Unlock */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold uppercase text-[var(--text-primary)] sm:text-3xl">
          What Partner Colleges Unlock
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b) => (
            <div
              key={b.title}
              className={`tactile-card rounded-3xl p-6 ${b.bg}`}
            >
              <CheckCircle2
                className={`h-6 w-6 ${
                  b.bg.includes("tile-sky-bg") ? "text-[var(--tile-sky-text)]" : "text-[#24212D]"
                }`}
                aria-hidden="true"
              />
              <h3
                className={`mt-4 font-display text-xl font-bold ${
                  b.bg.includes("tile-sky-bg") ? "text-[var(--tile-sky-text)]" : "text-[#24212D]"
                }`}
              >
                {b.title}
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  b.bg.includes("tile-sky-bg") ? "text-[var(--tile-sky-muted)]" : "text-[#24212D]/85"
                }`}
              >
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How Campus Chapters Work */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold uppercase text-[var(--text-primary)] sm:text-3xl">
          How Campus Chapters Work
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Express Interest",
              desc: "Reach out as a Student Lead, Faculty Coordinator, or Club President.",
            },
            {
              step: "02",
              title: "Connect With National Committee",
              desc: "Align on chapter activities—Fluency clubs, Connect Circle, or Live Projects.",
            },
            {
              step: "03",
              title: "Launch On Campus",
              desc: "Host your first open meetup, debate, or activation with full community support.",
            },
          ].map((s) => (
            <div key={s.step} className="tactile-card rounded-3xl bg-white p-6">
              <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-[#C9EF72] px-3 py-0.5 font-display text-xs font-bold tabular-nums">
                STEP {s.step}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-[#24212D]">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-[#605C6A]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Chapter Inquiry */}
      <section id="chapter-inquiry" className="mx-auto max-w-4xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="tactile-card-lg rounded-[28px] bg-[var(--tile-sky-bg)] p-7 sm:p-10">
          <h2 className="font-display text-2xl font-bold uppercase text-[var(--tile-sky-text)] sm:text-3xl">
            Campus Chapter Inquiry
          </h2>
          <p className="mt-2 text-sm text-[var(--tile-sky-muted)]">
            Select your role and prepare your chapter intro—or message us directly on WhatsApp.
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {ROLES.map((r) => {
              const active = role === r;
              return (
                <button
                  key={r}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRole(r)}
                  className={`tactile-chip rounded-full px-4 py-2 font-display text-xs font-bold sm:text-sm ${
                    active ? "bg-[#7554E8]  text-white" : "bg-white text-[#24212D]"
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Your Name"
                aria-label="Your Name"
                className="tactile-card w-full rounded-2xl bg-white px-4 py-3 text-sm font-medium text-[#24212D] placeholder:text-[#605C6A] focus:outline-none"
              />
              <input
                type="text"
                required
                value={campusName}
                onChange={(e) => setCampusName(e.target.value)}
                placeholder="College / University Name"
                aria-label="College or University Name"
                className="tactile-card w-full rounded-2xl bg-white px-4 py-3 text-sm font-medium text-[#24212D] placeholder:text-[#605C6A] focus:outline-none"
              />
            </div>

            {submitted && (
              <div className="tactile-card rounded-2xl bg-[#C9EF72] p-4 text-sm font-bold text-[#24212D]">
                Ready to connect as {role}
                {campusName ? ` from ${campusName}` : ""}! Continue via WhatsApp or the official Google Form below so the National Committee receives your request.
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="tactile-btn rounded-full bg-[#7554E8]  px-6 py-3 font-display text-sm font-bold uppercase text-white"
              >
                Prepare Chapter Inquiry
              </button>
              <a
                href={AUTHENTIC_LINKS.whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#C9EF72] px-6 py-3 font-display text-sm font-bold text-[#24212D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
