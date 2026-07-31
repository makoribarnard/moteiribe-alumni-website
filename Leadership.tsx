import { Landmark, Users2, ScrollText, Handshake } from "lucide-react";
import { COMMITTEES, EXCO_ROLES } from "@/data/content";
import { Reveal } from "@/lib/motion";
import SectionHead from "./SectionHead";

export default function Leadership() {
  return (
    <section id="governance" className="relative bg-cream-200 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="Governance · Servant leadership"
          title={
            <>
              Ten seats of service,
              <span className="block italic text-gold-600">not of status.</span>
            </>
          }
          lede="Power in this family is structured, shared and answerable — from the Executive Committee to the advisory Trustee Council."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_370px]">
          {/* executive committee */}
          <Reveal>
            <div className="rounded-2xl border border-cream-300 bg-cream-50 p-7 lg:p-9">
              <div className="mb-7 flex items-center justify-between gap-4">
                <h3 className="flex items-center gap-3 font-display text-xl font-bold text-navy-900">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-800 text-gold-400">
                    <Landmark className="h-5 w-5" aria-hidden />
                  </span>
                  Executive Committee
                </h3>
                <span className="rounded-full bg-gold-500/15 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold-700">
                  10 positions
                </span>
              </div>
              <ol className="grid gap-3 sm:grid-cols-2">
                {EXCO_ROLES.map((role, i) => (
                  <li
                    key={role}
                    className="group flex items-center gap-4 rounded-xl border border-cream-300 bg-cream-100/60 px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500/60 hover:bg-gold-100/40"
                  >
                    <span className="font-display text-lg font-bold text-gold-600 transition-colors group-hover:text-gold-700">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-bold text-navy-900">{role}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* committees + trustees */}
          <div className="flex flex-col gap-6">
            <Reveal delay={120}>
              <div className="rounded-2xl border border-cream-300 bg-cream-50 p-7">
                <h3 className="flex items-center gap-3 font-display text-lg font-bold text-navy-900">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-gold-400">
                    <Users2 className="h-4.5 w-4.5" aria-hidden />
                  </span>
                  Working committees
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {COMMITTEES.map((c) => (
                    <li
                      key={c}
                      className="rounded-full border border-navy-800/15 bg-cream-100 px-3.5 py-1.5 text-xs font-bold text-navy-800 transition-colors hover:border-gold-600 hover:text-gold-700"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <div className="relative overflow-hidden rounded-2xl bg-navy-900 p-7 text-cream-50">
                <div aria-hidden className="dot-grid absolute inset-0 opacity-30" />
                <h3 className="relative flex items-center gap-3 font-display text-lg font-bold">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500 text-navy-900">
                    <ScrollText className="h-4.5 w-4.5" aria-hidden />
                  </span>
                  Trustee Council
                </h3>
                <p className="relative mt-4 text-sm leading-relaxed text-cream-100/70">
                  An advisory body — the Principal (ex-officio) and five senior alumni — bridging the group with the
                  institution and preserving its memory. No executive power; all moral weight.
                </p>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="flex items-start gap-4 rounded-2xl border border-gold-600/30 bg-gold-100/50 p-6">
                <Handshake className="mt-1 h-6 w-6 shrink-0 text-gold-700" aria-hidden />
                <p className="font-display text-base italic leading-relaxed text-navy-800">
                  “To stand together in joy and in sorrow, today, tomorrow, forever.”
                  <span className="mt-1 block text-xs font-bold not-italic uppercase tracking-[0.18em] text-gold-700">
                    Our promise
                  </span>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
