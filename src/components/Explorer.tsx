import { useState } from "react";
import { ExternalLink, ChevronRight } from "lucide-react";
import { ARTICLES, DRIVE_URL } from "@/data/content";
import { Reveal } from "@/lib/motion";
import SectionHead from "./SectionHead";
import { cn } from "@/utils/cn";

export default function Explorer() {
  const [active, setActive] = useState(0);
  const article = ARTICLES[active];
  const Icon = article.icon;

  return (
    <section id="blueprint" className="relative overflow-hidden bg-navy-950 py-20 text-cream-50 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="animate-glow absolute left-1/2 top-0 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-gold-500/8 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            tone="dark"
            eyebrow="Product · The online blueprint"
            title={
              <>
                The whole constitution,
                <span className="block italic text-gold-400">one tap away.</span>
              </>
            }
            lede="Browse every article of the 2026 Edition below — the same clauses that govern our welfare, distilled for reading on any screen."
          />
          <Reveal delay={150}>
            <p className="shrink-0 rounded-full border border-gold-500/30 bg-gold-500/10 px-5 py-2.5 font-display text-sm font-semibold text-gold-300">
              Article {article.number} <span className="text-cream-100/40">of</span> X
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[340px_1fr]">
          {/* article navigation */}
          <Reveal className="lg:max-h-[640px]">
            <nav
              aria-label="Constitution articles"
              className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:pb-0 lg:pr-2"
            >
              {ARTICLES.map((a, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={a.id}
                    onClick={() => setActive(i)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "group flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-300 lg:w-full",
                      isActive
                        ? "border-gold-500 bg-gold-500 text-navy-900 shadow-[0_14px_34px_-14px_rgba(212,175,55,0.7)]"
                        : "glass border-white/10 text-cream-100/80 hover:border-gold-500/40 hover:text-gold-200"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-display text-sm font-bold",
                        isActive ? "bg-navy-900/10 text-navy-900" : "bg-white/5 text-gold-400"
                      )}
                    >
                      {a.number}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold">{a.title}</span>
                      <span className={cn("hidden truncate text-xs lg:block", isActive ? "text-navy-800/80" : "text-cream-100/50")}>
                        {a.summary}
                      </span>
                    </span>
                    <ChevronRight
                      className={cn(
                        "ml-auto hidden h-4 w-4 shrink-0 transition-transform duration-300 lg:block",
                        isActive ? "text-navy-900" : "text-cream-100/30 group-hover:translate-x-0.5"
                      )}
                      aria-hidden
                    />
                  </button>
                );
              })}
            </nav>
          </Reveal>

          {/* article pane */}
          <Reveal delay={120}>
            <div key={article.id} className="animate-article-in glass relative h-full overflow-hidden rounded-2xl p-7 lg:p-10">
              <div aria-hidden className="absolute -right-10 -top-10 h-44 w-44 rounded-full border-[14px] border-gold-500/10" />
              <div className="relative flex items-start gap-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold-500 text-navy-900">
                  <Icon className="h-7 w-7" aria-hidden />
                </span>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-gold-400">
                    Article {article.number}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-cream-50 sm:text-3xl">{article.title}</h3>
                  <p className="mt-1.5 text-sm text-cream-100/60">{article.summary}</p>
                </div>
              </div>

              <dl className="relative mt-8 space-y-0 divide-y divide-white/8">
                {article.clauses.map((c) => (
                  <div key={c.term} className="grid gap-1.5 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                    <dt className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-gold-300">{c.term}</dt>
                    <dd className="text-[15px] leading-relaxed text-cream-100/85">{c.detail}</dd>
                  </div>
                ))}
              </dl>

              <div className="relative mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <p className="text-sm text-cream-100/55">
                  Reading the <span className="font-bold text-gold-300">2026 Edition</span> · adopted 24 May 2026
                </p>
                <a
                  href={DRIVE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-gold-300 transition-all duration-300 hover:bg-gold-500 hover:text-navy-900"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  Full document
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
