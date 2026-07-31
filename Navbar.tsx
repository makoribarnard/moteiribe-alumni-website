import { useEffect, useState } from "react";
import { Menu, X, FileText } from "lucide-react";
import { NAV_LINKS, DRIVE_URL } from "@/data/content";
import { useScrollProgress } from "@/lib/motion";
import { cn } from "@/utils/cn";
import crest from "@/assets/crest.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* scroll progress */}
      <div
        aria-hidden
        className="absolute left-0 top-0 h-[3px] bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 transition-[width] duration-150"
        style={{ width: `${progress * 100}%` }}
      />
      <div
        className={cn(
          "transition-all duration-500",
          scrolled
            ? "bg-navy-900/90 shadow-[0_12px_40px_-16px_rgba(4,16,31,0.7)] backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8"
        >
          <a href="#top" className="group flex items-center gap-3" aria-label="Moteiribe Alumni Welfare Group — home">
            <img
              src={crest}
              alt="Moteiribe Alumni Welfare Group crest"
              className="h-10 w-10 rounded-full ring-2 ring-gold-500/70 transition-transform duration-500 group-hover:scale-105 lg:h-11 lg:w-11"
            />
            <span className="leading-tight">
              <span className="block font-brand text-[15px] font-bold tracking-[0.18em] text-cream-50 lg:text-base">
                MOTEIRIBE
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-400">
                Alumni Welfare Group
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="nav-link text-[13px] font-600 uppercase tracking-[0.14em] text-cream-100/80 transition-colors hover:text-gold-300"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={DRIVE_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-[13px] font-extrabold uppercase tracking-[0.1em] text-navy-900 shadow-[0_10px_28px_-10px_rgba(212,175,55,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-400 sm:inline-flex"
            >
              <FileText className="h-4 w-4" aria-hidden />
              Open Constitution
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/20 text-cream-50 transition-colors hover:border-gold-400 hover:text-gold-300 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* mobile panel */}
      <div
        className={cn(
          "overflow-hidden bg-navy-900/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 lg:hidden",
          open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <ul className="space-y-1 px-6 py-6">
          {NAV_LINKS.map((l, i) => (
            <li key={l.href} style={{ transitionDelay: `${i * 40}ms` }}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm font-bold uppercase tracking-[0.16em] text-cream-100/85 transition-colors hover:bg-white/5 hover:text-gold-300"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a
              href={DRIVE_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-3 text-sm font-extrabold uppercase tracking-[0.1em] text-navy-900"
            >
              <FileText className="h-4 w-4" /> Open Constitution
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
