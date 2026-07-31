import { Quote } from "lucide-react";
import { TESTIMONIALS, type Testimonial } from "@/data/content";
import { Reveal } from "@/lib/motion";
import SectionHead from "./SectionHead";
import { cn } from "@/utils/cn";

const TONE: Record<Testimonial["tone"], string> = {
  gold: "bg-gold-500 text-navy-900",
  navy: "bg-navy-600 text-cream-50",
  leaf: "bg-leaf-600 text-cream-50",
  wine: "bg-wine-600 text-cream-50",
};

export default function Testimonials() {
  return (
    <section id="voices" className="relative overflow-hidden bg-navy-900 py-20 text-cream-50 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="dot-grid absolute inset-0 opacity-30" />
        <div className="animate-glow absolute right-0 top-1/4 h-96 w-96 rounded-full bg-gold-500/8 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          tone="dark"
          align="center"
          eyebrow="Voices · The family speaks"
          title={
            <>
              Solidarity you can
              <span className="italic text-gold-400"> actually feel.</span>
            </>
          }
          lede="Members and teachers on what the constitution means when it matters most."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 110}>
              <figure
                className={cn(
                  "glass card-lift group h-full rounded-2xl p-7 transition-transform duration-500 lg:p-9",
                  i % 2 === 0 ? "md:-rotate-1 md:hover:rotate-0" : "md:rotate-1 md:hover:rotate-0"
                )}
              >
                <Quote className="h-8 w-8 text-gold-500/70 transition-transform duration-500 group-hover:scale-110" aria-hidden />
                <blockquote className="mt-5 font-display text-lg font-medium italic leading-relaxed text-cream-100/90 lg:text-xl">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-4 border-t border-white/10 pt-6">
                  <span
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-full font-display text-base font-bold ring-2 ring-white/20",
                      TONE[t.tone]
                    )}
                  >
                    {t.initials}
                  </span>
                  <span>
                    <span className="block font-bold text-cream-50">{t.name}</span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-gold-400/90">
                      {t.meta}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
