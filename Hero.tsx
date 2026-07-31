import type { CSSProperties } from "react";
import { ArrowDown, FileText, HandHeart, ShieldCheck, ScrollText } from "lucide-react";
import { Reveal } from "@/lib/motion";
import Countdown from "./Countdown";
import crest from "@/assets/crest.png";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy-950 text-cream-50">
      {/* ambient layers */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(1100px_620px_at_78%_-10%,rgba(212,175,55,0.16),transparent_60%),radial-gradient(900px_560px_at_-10%_110%,rgba(22,64,111,0.5),transparent_60%)]" />
        <div className="dot-grid absolute inset-0 opacity-60" />
        <div className="animate-glow absolute -right-32 top-24 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="animate-glow absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-navy-500/25 blur-3xl [animation-delay:-6s]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-20 pt-32 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:px-8 lg:pb-28 lg:pt-40">
        {/* left — the promise */}
        <div>
          <Reveal>
            <p className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-300">
              <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-gold-400" />
              Constitution · 2026 Edition
              <span className="hidden text-cream-100/40 sm:inline">|</span>
              <span className="hidden text-cream-100/70 sm:inline">Adopted 24 May 2026</span>
            </p>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-6 font-display text-[2.7rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.4rem]">
              Together, we shall
              <span className="mt-1 block italic text-gold-400">never walk alone.</span>
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-cream-100/75 sm:text-lg">
              The complete blueprint of the Moteiribe Alumni Welfare Group — now online.
              Every article, benefit and safeguard of our 2026 Constitution, written in
              plain language so every member knows exactly how this family stands together.
            </p>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#blueprint"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-extrabold uppercase tracking-[0.12em] text-navy-900 shadow-[0_16px_40px_-14px_rgba(212,175,55,0.8)] transition-all duration-300 hover:-translate-y-1 hover:bg-gold-400"
              >
                <ScrollText className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-6" aria-hidden />
                Explore the Blueprint
              </a>
              <a
                href="#faq"
                className="inline-flex items-center gap-2.5 rounded-full border border-cream-100/25 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-cream-50 transition-all duration-300 hover:border-gold-400 hover:text-gold-300"
              >
                Read the Quick FAQ
              </a>
            </div>
          </Reveal>

          <Reveal delay={480}>
            <dl className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-cream-100/10 border-t border-cream-100/10 pt-6">
              {[
                { v: "KSh 200", l: "per case, per member" },
                { v: "7 days", l: "to stand together" },
                { v: "95%", l: "reaches the family" },
              ].map((s) => (
                <div key={s.l} className="px-4 first:pl-0">
                  <dt className="sr-only">{s.l}</dt>
                  <dd className="font-display text-xl font-bold text-gold-300 sm:text-2xl">{s.v}</dd>
                  <dd className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-cream-100/55">
                    {s.l}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* right — crest + countdown */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative mx-auto aspect-square w-[280px] sm:w-[340px] lg:w-[400px]">
            <div aria-hidden className="animate-spin-slower absolute -inset-5 rounded-full border-2 border-dashed border-gold-500/25" />
            <div aria-hidden className="absolute -inset-10 rounded-full border border-gold-500/10" />
            <div className="absolute inset-0 overflow-hidden rounded-full shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)] ring-4 ring-gold-500/60">
              <img src={crest} alt="Moteiribe Alumni Welfare Group crest — unity, support, legacy" className="h-full w-full object-cover" />
            </div>

            {/* floating clause chips */}
            <div
              className="animate-floaty-soft glass absolute -left-10 top-8 hidden items-center gap-2.5 rounded-xl px-4 py-3 sm:flex"
              style={{ "--tilt": "-3deg" } as CSSProperties}
            >
              <HandHeart className="h-5 w-5 text-gold-400" aria-hidden />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cream-100/55">Article V</p>
                <p className="text-sm font-bold text-cream-50">Welfare Benefits</p>
              </div>
            </div>
            <div
              className="animate-floaty-soft glass absolute -right-6 top-1/3 hidden items-center gap-2.5 rounded-xl px-4 py-3 sm:flex [animation-delay:-2.5s]"
              style={{ "--tilt": "2.5deg" } as CSSProperties}
            >
              <ShieldCheck className="h-5 w-5 text-gold-400" aria-hidden />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cream-100/55">Article VIII</p>
                <p className="text-sm font-bold text-cream-50">Audited Annually</p>
              </div>
            </div>
            <div
              className="animate-floaty-soft glass absolute -bottom-4 left-2 flex items-center gap-2.5 rounded-xl px-4 py-3 [animation-delay:-4s]"
              style={{ "--tilt": "-1.5deg" } as CSSProperties}
            >
              <FileText className="h-5 w-5 text-gold-400" aria-hidden />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cream-100/55">The Blueprint</p>
                <p className="text-sm font-bold text-cream-50">10 Articles · Living Document</p>
              </div>
            </div>
          </div>

          <Reveal delay={300} className="relative z-10 mx-auto mt-10 w-full max-w-md">
            <Countdown />
          </Reveal>
        </div>
      </div>

      {/* scroll cue */}
      <div aria-hidden className="relative flex justify-center pb-8">
        <a href="#proof" className="flex flex-col items-center gap-2 text-cream-100/40 transition-colors hover:text-gold-300">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
