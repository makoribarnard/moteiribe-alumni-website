import { useState } from "react";
import { ChevronDown, ScrollText, HandHeart, Wallet } from "lucide-react";
import { FAQS } from "@/data/content";
import { Reveal } from "@/lib/motion";
import SectionHead from "./SectionHead";
import { cn } from "@/utils/cn";

const STEWARDS = [
  { icon: ScrollText, role: "The Secretary", scope: "Constitution & amendments" },
  { icon: HandHeart, role: "Welfare Coordinator", scope: "Benefits & claims" },
  { icon: Wallet, role: "The Treasurer", scope: "Contributions & reports" },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative bg-cream-200 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[370px_1fr]">
          {/* sticky intro */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead
              eyebrow="Quick FAQ · 2026"
              title={
                <>
                  Your questions,
                  <span className="block italic text-gold-600">answered plainly.</span>
                </>
              }
              lede="Your welfare protected. Your constitution simplified. Fifteen answers every member should know."
            />
            <Reveal delay={200}>
              <div className="mt-8 rounded-2xl border border-cream-300 bg-cream-50 p-6">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-gold-600">Need more clarity?</p>
                <ul className="mt-4 space-y-4">
                  {STEWARDS.map((s) => {
                    const Icon = s.icon;
                    return (
                      <li key={s.role} className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-800 text-gold-400">
                          <Icon className="h-4.5 w-4.5" aria-hidden />
                        </span>
                        <span>
                          <span className="block text-sm font-bold text-navy-900">{s.role}</span>
                          <span className="block text-xs text-ink-600">{s.scope}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* accordion */}
          <div className="space-y-3">
            {FAQS.map((f, i) => {
              const Icon = f.icon;
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={Math.min(i * 40, 240)}>
                  <div
                    className={cn(
                      "overflow-hidden rounded-xl border transition-colors duration-300",
                      isOpen ? "border-gold-600/50 bg-cream-50 shadow-[0_16px_40px_-24px_rgba(10,35,66,0.4)]" : "border-cream-300 bg-cream-50/70 hover:border-gold-600/40"
                    )}
                  >
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-300",
                          isOpen ? "bg-gold-500 text-navy-900" : "bg-navy-800/5 text-navy-700"
                        )}
                      >
                        <Icon className="h-4.5 w-4.5" aria-hidden />
                      </span>
                      <span className="flex-1 text-[15px] font-bold text-navy-900 sm:text-base">
                        <span className="mr-2 font-display text-gold-600">{String(i + 1).padStart(2, "0")}</span>
                        {f.q}
                      </span>
                      <ChevronDown
                        className={cn("h-5 w-5 shrink-0 text-gold-600 transition-transform duration-400", isOpen && "rotate-180")}
                        aria-hidden
                      />
                    </button>
                    <div
                      className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="border-t border-cream-300 px-5 pb-5 pt-4 pl-[4.5rem] text-[15px] leading-relaxed text-ink-700 sm:px-6 sm:pl-[4.75rem]">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
