import { PILLARS } from "@/data/content";
import { Reveal } from "@/lib/motion";
import SectionHead from "./SectionHead";
import { cn } from "@/utils/cn";

export default function Pillars() {
  return (
    <section className="relative bg-cream-200 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="Features · The framework"
          align="center"
          title={
            <>
              A progressive framework for
              <span className="italic text-gold-600"> lifelong solidarity</span>
            </>
          }
          lede="Six pillars carry the constitution — each one a promise with a procedure behind it."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            const large = p.span?.includes("row-span-2");
            return (
              <Reveal key={p.title} delay={i * 90} className={cn(p.span)}>
                <article
                  className={cn(
                    "card-lift group relative flex h-full flex-col overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 p-7 lg:p-8",
                    large && "bg-navy-900 text-cream-50"
                  )}
                >
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <span
                      className={cn(
                        "inline-flex h-13 w-13 items-center justify-center rounded-xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105",
                        large ? "bg-gold-500 text-navy-900" : "bg-navy-800 text-gold-400"
                      )}
                      style={{ height: "3.25rem", width: "3.25rem" }}
                    >
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em]",
                        large ? "bg-white/10 text-gold-300" : "bg-navy-800/5 text-navy-700"
                      )}
                    >
                      {p.tag}
                    </span>
                  </div>

                  <h3 className={cn("font-display text-2xl font-bold", large ? "text-cream-50 lg:text-3xl" : "text-navy-900")}>
                    {p.title}
                  </h3>
                  <p className={cn("mt-3 leading-relaxed", large ? "text-cream-100/75 lg:text-lg" : "text-ink-600")}>
                    {p.body}
                  </p>

                  {large && (
                    <div className="mt-auto grid grid-cols-3 gap-3 border-t border-white/10 pt-6 lg:mt-8">
                      {[
                        { v: "95%", l: "to beneficiary" },
                        { v: "5%", l: "admin only" },
                        { v: "14 d", l: "max delivery" },
                      ].map((m) => (
                        <div key={m.l}>
                          <p className="font-display text-xl font-bold text-gold-300">{m.v}</p>
                          <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-cream-100/55">{m.l}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
