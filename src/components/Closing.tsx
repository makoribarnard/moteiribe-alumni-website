import { ExternalLink, Link2, ArrowUpRight } from "lucide-react";
import { DRIVE_URL, NAV_LINKS, NOBEL_PRINCIPLES, ARTICLES, VALUES } from "@/data/content";
import { Reveal } from "@/lib/motion";
import Countdown from "./Countdown";
import crest from "@/assets/crest.png";

const HANDS_IMG =
  "https://images.pexels.com/photos/33963829/pexels-photo-33963829.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

export default function Closing() {
  return (
    <>
      {/* ---- final CTA ---- */}
      <section id="join" className="relative overflow-hidden bg-navy-950 text-cream-50">
        <img
          src={HANDS_IMG}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-[0.14]"
          loading="lazy"
        />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(900px_500px_at_20%_0%,rgba(212,175,55,0.14),transparent_60%),linear-gradient(180deg,rgba(4,16,31,0.75),rgba(4,16,31,0.95))]" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <Reveal>
                <p className="flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.28em] text-gold-400">
                  <span className="h-px w-8 bg-gold-500/60" aria-hidden /> Access the full constitution
                </p>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-[3.4rem]">
                  One Family. One Mission.
                  <span className="block italic text-gold-400">One Destiny.</span>
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-cream-100/75 sm:text-lg">
                  Read every clause in the official document, cast your voice before the poll closes, and help carry
                  this blueprint into the next generation of Moteiribe.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <div className="mt-9 flex flex-wrap gap-4">
                  <a
                    href={DRIVE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-extrabold uppercase tracking-[0.12em] text-navy-900 shadow-[0_16px_40px_-14px_rgba(212,175,55,0.8)] transition-all duration-300 hover:-translate-y-1 hover:bg-gold-400"
                  >
                    Open the Full Constitution
                    <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </a>
                  <a
                    href="#membership"
                    className="inline-flex items-center gap-2 rounded-full border border-cream-100/25 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.12em] transition-all duration-300 hover:border-gold-400 hover:text-gold-300"
                  >
                    Become a Member <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </div>
              </Reveal>
              <Reveal delay={400}>
                <a
                  href={DRIVE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="glass mt-8 flex max-w-xl items-center gap-3 rounded-xl px-5 py-4 transition-colors hover:border-gold-500/40"
                >
                  <Link2 className="h-5 w-5 shrink-0 text-gold-400" aria-hidden />
                  <span className="truncate text-xs text-cream-100/60">{DRIVE_URL}</span>
                </a>
              </Reveal>
            </div>

            <Reveal delay={200}>
              <div className="space-y-6">
                <Countdown />
                <div className="glass rounded-2xl p-6">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-gold-300">Nobel principles</p>
                  <ul className="mt-4 grid grid-cols-2 gap-2.5">
                    {NOBEL_PRINCIPLES.map((p) => (
                      <li
                        key={p}
                        className="flex items-center gap-2.5 rounded-lg bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-cream-100/85"
                      >
                        <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-gold-500" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- footer ---- */}
      <footer className="border-t border-white/10 bg-navy-950 text-cream-100/70">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
            <div>
              <a href="#top" className="flex items-center gap-3">
                <img src={crest} alt="Moteiribe Alumni Welfare Group crest" className="h-12 w-12 rounded-full ring-2 ring-gold-500/60" />
                <span>
                  <span className="block font-brand text-base font-bold tracking-[0.18em] text-cream-50">MOTEIRIBE</span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-400">
                    Alumni Welfare Group
                  </span>
                </span>
              </a>
              <p className="mt-5 max-w-xs font-display text-lg italic leading-snug text-gold-300">
                “Together, We Shall Never Walk Alone.”
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {VALUES.slice(0, 5).map((v) => (
                  <li key={v} className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream-100/55">
                    {v}
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label="Explore">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-gold-400">Explore</h3>
              <ul className="mt-5 space-y-3 text-sm">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="transition-colors hover:text-gold-300">{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Constitution articles">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-gold-400">The Blueprint</h3>
              <ul className="mt-5 space-y-3 text-sm">
                {ARTICLES.slice(0, 6).map((a) => (
                  <li key={a.id}>
                    <a href="#blueprint" className="transition-colors hover:text-gold-300">
                      <span className="font-display text-gold-600">{a.number}.</span> {a.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-gold-400">Stewardship</h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li><strong className="block text-cream-50">The Secretary</strong>Constitution, amendments & clarity</li>
                <li><strong className="block text-cream-50">Welfare Coordinator</strong>Benefits, claims & delivery</li>
                <li><strong className="block text-cream-50">The Treasurer</strong>Contributions, accounts & audits</li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-cream-100/45 sm:flex-row">
            <p>© 2026 Moteiribe Alumni Welfare Group. Voluntary · Non-political · Non-profit.</p>
            <p className="flex items-center gap-2">
              <span aria-hidden className="h-1 w-1 rotate-45 bg-gold-500" />
              Adopted by the members · 24 May 2026
              <span aria-hidden className="h-1 w-1 rotate-45 bg-gold-500" />
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
