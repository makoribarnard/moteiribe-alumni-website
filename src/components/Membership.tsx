import { Check, Crown } from "lucide-react";
import { TIERS } from "@/data/content";
import { Reveal } from "@/lib/motion";
import SectionHead from "./SectionHead";
import { cn } from "@/utils/cn";

export default function Membership() {
  return (
    <section id="membership" className="relative bg-cream-100 py-20 lg:py-28">
      <div aria-hidden className="paper-lines absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          align="center"
          eyebrow="Membership · Choose your seat"
          title={
            <>
              One constitution,
              <span className="block italic text-gold-600">three ways to belong.</span>
            </>
          }
          lede="Every category has a defined place, voice and path. Registration is a single KSh 200 — the rest is solidarity."
        />

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 120} className="h-full">
              <article
                className={cn(
                  "card-lift relative flex h-full flex-col rounded-2xl border p-8",
                  tier.featured
                    ? "border-gold-500 bg-navy-900 text-cream-50 shadow-[0_30px_70px_-30px_rgba(7,26,51,0.8)] lg:-translate-y-4"
                    : "border-cream-300 bg-cream-50 text-navy-900"
                )}
              >
                {tier.featured && (
                  <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gold-500 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-navy-900">
                    <Crown className="h-3.5 w-3.5" aria-hidden /> Most chosen
                  </span>
                )}

                <p className={cn("text-[11px] font-extrabold uppercase tracking-[0.22em]", tier.featured ? "text-gold-400" : "text-gold-600")}>
                  {tier.who}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold">{tier.name}</h3>

                <div className="mt-6 flex items-end gap-2">
                  <p className="font-display text-4xl font-bold">{tier.fee}</p>
                </div>
                <p className={cn("mt-1 text-xs font-semibold uppercase tracking-[0.14em]", tier.featured ? "text-cream-100/55" : "text-ink-600")}>
                  {tier.feeNote}
                </p>

                <p
                  className={cn(
                    "mt-5 rounded-lg px-4 py-2.5 text-center text-xs font-extrabold uppercase tracking-[0.12em]",
                    tier.featured ? "bg-gold-500/15 text-gold-300" : "bg-navy-800/5 text-navy-700"
                  )}
                >
                  {tier.contribution}
                </p>

                <ul className={cn("mt-7 space-y-3.5 border-t pt-7 text-sm leading-relaxed", tier.featured ? "border-white/10" : "border-cream-300")}>
                  {tier.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check
                        className={cn("mt-0.5 h-4 w-4 shrink-0", tier.featured ? "text-gold-400" : "text-leaf-600")}
                        aria-hidden
                      />
                      <span className={tier.featured ? "text-cream-100/85" : "text-ink-700"}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#join"
                  className={cn(
                    "mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-extrabold uppercase tracking-[0.12em] transition-all duration-300 hover:-translate-y-0.5",
                    tier.featured
                      ? "bg-gold-500 text-navy-900 hover:bg-gold-400"
                      : "border border-navy-800/25 text-navy-900 hover:border-gold-600 hover:text-gold-700"
                  )}
                >
                  {tier.cta}
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-ink-600">
            Missing three mandatory payments may pause a membership — but a{" "}
            <strong className="text-navy-900">hardship waiver</strong> is always available for members who communicate
            early. Nobody is left behind for being honest.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
