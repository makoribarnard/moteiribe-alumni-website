import { Users, Heart, Baby, UserRound, LifeBuoy, Info } from "lucide-react";
import { COVERAGE, SUPPORT_FLOW } from "@/data/content";
import { Reveal } from "@/lib/motion";
import SectionHead from "./SectionHead";

const COVERAGE_ICONS = [Users, Heart, Baby, UserRound];

export default function Benefits() {
  return (
    <section id="welfare" className="relative overflow-hidden bg-cream-100 py-20 lg:py-28">
      <div aria-hidden className="paper-lines absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="Welfare · The core heart"
          title={
            <>
              When grief comes,
              <span className="block italic text-gold-600">the family moves as one.</span>
            </>
          }
          lede="Bereavement support is the beating heart of the group — clearly defined, fairly funded, and delivered on time."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* coverage card */}
          <Reveal>
            <div className="card-lift relative h-full overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 p-8 lg:p-10">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />
              <h3 className="font-display text-2xl font-bold text-navy-900">Bereavement coverage</h3>
              <p className="mt-2 text-sm text-ink-600">We stand with members for the loss of:</p>

              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {COVERAGE.map((c, i) => {
                  const Icon = COVERAGE_ICONS[i];
                  return (
                    <li
                      key={c.label}
                      className="group flex items-center gap-4 rounded-xl border border-cream-300 bg-cream-100/70 p-4 transition-all duration-300 hover:border-gold-500/60 hover:bg-gold-100/40"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-800 text-gold-400 transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span>
                        <span className="block font-display text-lg font-bold text-navy-900">{c.label}</span>
                        <span className="block text-xs text-ink-600">{c.detail}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-7 flex items-start gap-3 rounded-xl bg-navy-800/5 p-4 text-sm text-ink-700">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden />
                <p>
                  Siblings and legal guardians are <strong>not yet covered</strong> — unless members resolve otherwise
                  for a separate fund.
                </p>
              </div>

              <div className="mt-7 grid grid-cols-3 divide-x divide-cream-300 border-t border-cream-300 pt-6 text-center">
                {[
                  { v: "KSh 200", l: "per case" },
                  { v: "KSh 200", l: "joining fee" },
                  { v: "5%", l: "admin cap" },
                ].map((m) => (
                  <div key={m.l} className="px-2">
                    <p className="font-display text-lg font-bold text-navy-900">{m.v}</p>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-gold-600">{m.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* support flow timeline */}
          <Reveal delay={140}>
            <div className="h-full rounded-2xl border border-navy-800/10 bg-navy-900 p-8 text-cream-50 lg:p-10">
              <h3 className="font-display text-2xl font-bold">How support flows</h3>
              <p className="mt-2 text-sm text-cream-100/60">From announcement to delivery — transparent at every step.</p>

              <ol className="relative mt-8 space-y-8 before:absolute before:bottom-4 before:left-[22px] before:top-4 before:w-px before:bg-gradient-to-b before:from-gold-500/70 before:via-gold-500/30 before:to-transparent">
                {SUPPORT_FLOW.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <li key={s.title} className="relative flex gap-5">
                      <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/50 bg-navy-800 text-gold-400">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <div className="pt-1">
                        <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-gold-400">Step {i + 1}</p>
                        <p className="mt-0.5 font-display text-lg font-bold">{s.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-cream-100/65">{s.detail}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-8 flex items-start gap-3 rounded-xl border border-gold-500/25 bg-gold-500/10 p-4">
                <LifeBuoy className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden />
                <p className="text-sm leading-relaxed text-cream-100/80">
                  <strong className="text-gold-300">Emergency support:</strong> beyond bereavement, voluntary appeals
                  may be raised — up to 4 per year.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
