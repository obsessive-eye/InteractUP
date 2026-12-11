import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, ExternalLink } from "lucide-react";
import { INITIATIVES } from "@/data/initiatives";
import { AUTHENTIC_LINKS } from "@/data/navigation";
import { ACCENT_BG } from "@/lib/accents";

export function generateStaticParams() {
  return INITIATIVES.map((init) => ({ slug: init.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initiative = INITIATIVES.find((i) => i.slug === slug);
  if (!initiative) return { title: "Initiative Not Found" };
  return {
    title: initiative.name,
    description: initiative.description,
  };
}

export default async function InitiativeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initiative = INITIATIVES.find((i) => i.slug === slug);

  if (!initiative) {
    notFound();
  }

  const related = INITIATIVES.filter(
    (item) => item.slug !== initiative.slug && item.category === initiative.category
  ).slice(0, 3);

  const stepColors = ["bg-[#C9EF72]", "bg-[#8CDDF5]", "bg-[#FFC6D9]"];

  return (
    <div className="pb-16">
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <Link
          href="/initiatives"
          className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--outline-color)] bg-white px-4 py-2 font-display text-xs font-bold text-[#24212D] transition-colors hover:bg-[#F6F0E7]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Initiatives</span>
        </Link>

        {/* Hero Split */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`rounded-full border-2 border-[var(--outline-color)] px-3.5 py-1 font-display text-xs font-bold uppercase ${ACCENT_BG[initiative.accent]}`}
              >
                {initiative.shortTag}
              </span>
              <span className="rounded-full border-2 border-[var(--outline-color)] bg-white px-3.5 py-1 font-display text-xs font-bold text-[#24212D]">
                {initiative.format}
              </span>
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-[var(--text-primary)] sm:text-5xl">
              {initiative.name}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {initiative.longDescription}
            </p>

            <div className="tactile-card mt-6 rounded-2xl bg-[var(--bg-soft-lime)] p-4">
              <p className="font-display text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                How to Participate
              </p>
              <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {initiative.pathway}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={AUTHENTIC_LINKS.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex items-center gap-2 rounded-full bg-[#7554E8]  px-6 py-3.5 font-display text-sm font-bold uppercase text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>JOIN THIS INITIATIVE</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/find-your-circle"
                className="tactile-btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-3.5 font-display text-sm font-bold text-[#24212D]"
              >
                Match Other Circles
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="tactile-card-lg overflow-hidden rounded-[28px] bg-[var(--bg-secondary)] p-3">
              <video
                src={initiative.video}
                poster={initiative.image}
                autoPlay
                muted
                loop
                playsInline
                controls
                className="aspect-video w-full rounded-2xl border-2 border-[var(--outline-color)] object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* How It Works */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold uppercase text-[var(--text-primary)] sm:text-3xl">
            How It Works
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {initiative.howItWorks.map((step, idx) => (
              <div
                key={step.step}
                className={`tactile-card rounded-3xl p-6 ${stepColors[idx % stepColors.length]}`}
              >
                <span className="inline-block rounded-full border-2 border-[var(--outline-color)] bg-white px-3 py-0.5 font-display text-xs font-bold tabular-nums text-[#24212D]">
                  STEP {step.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#24212D]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#24212D]/85">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* What You'll Experience */}
        <section className="mt-14">
          <div className="tactile-card-lg rounded-[28px] bg-white p-7 sm:p-9">
            <h2 className="font-display text-2xl font-bold uppercase text-[#24212D]">
              What You&apos;ll Experience
            </h2>
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              {initiative.highlights.map((hl) => (
                <div
                  key={hl}
                  className="flex items-start gap-2.5 rounded-2xl border-2 border-[var(--outline-color)] bg-[#FFF9F0] p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#7554E8]"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-[#24212D]">{hl}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Initiatives */}
        {related.length > 0 && (
          <section className="mt-16">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold uppercase text-[var(--text-primary)]">
                Related Initiatives
              </h2>
              <Link
                href="/initiatives"
                className="font-display text-sm font-bold text-[#7554E8] hover:underline"
              >
                See All 13 →
              </Link>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/initiatives/${rel.slug}`}
                  className="tactile-card tactile-card-interactive group flex flex-col justify-between rounded-3xl bg-white p-6"
                >
                  <div>
                    <span
                      className={`inline-block rounded-full border-2 border-[var(--outline-color)] px-3 py-0.5 font-display text-xs font-bold ${ACCENT_BG[rel.accent]}`}
                    >
                      {rel.shortTag}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold text-[#24212D]">
                      {rel.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#605C6A]">{rel.description}</p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 font-display text-sm font-bold text-[#7554E8]">
                    <span>Explore Initiative</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
