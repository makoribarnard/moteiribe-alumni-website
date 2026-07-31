import { BadgeCheck } from "lucide-react";
import { MARQUEE_ITEMS, STATS } from "@/data/content";
import { Counter, Reveal } from "@/lib/motion";
import SectionHead from "./SectionHead";

function MarqueeRow() {
  return (
    <div className="flex shrink-0 items-center">
      {MARQUEE_ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-sm font-semibold italic tracking-wide text-gold-200 sm:text-base">
            {item}
          </span>
          <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-gold-500/70" />
        </span>
      ))}
    </div>
  );
}

export default function TrustBand() {
  return (
    <>
      {/* values marquee */}
      <div className="relative overflow-hidden border-y border-gold-500/25 bg-navy-900 py-4" aria-hidden>
        <div className="animate-marquee flex w-max">
          <MarqueeRow />
          <MarqueeRow />
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-navy-900 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-navy-900 to-transparent" />
      </div>

      {/* proof stats */}
      <section id="proof" className="relative bg-cream-100 py-20 lg:py-28">
        <div aria-hidden className="paper-lines absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <SectionHead
              eyebrow="Social proof · The record"
              title={
                <>
                  United by heritage,
                  <span className="block italic text-gold-600">strengthened by solidarity.</span>
                </>
              }
              lede="Adopted by the members of Moteiribe Alumni Welfare Group on 24 May 2026 — a constitution built clause by clause, vote by vote."
            />
            <Reveal delay={200}>
              <div className="flex items-center gap-3 rounded-2xl border border-navy-800/10 bg-navy-800 px-5 py-4 text-cream-50 shadow-lg">
                <BadgeCheck className="h-8 w-8 shrink-0 text-gold-400" aria-hidden />
                <p className="text-sm font-semibold leading-snug">
                  Ratified by member poll
                  <span className="block text-xs font-medium text-cream-100/60">One Family · One Mission · One Destiny</span>
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 110}>
                <div className="card-lift group relative h-full overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 p-7">
                  <span aria-hidden className="gold-rule absolute inset-x-0 top-0 h-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <p className="font-display text-4xl font-bold text-navy-800 lg:text-[2.75rem]">
                    <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-sm font-extrabold uppercase tracking-[0.14em] text-gold-600">{s.label}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">{s.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
