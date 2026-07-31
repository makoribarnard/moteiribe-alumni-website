import type { ReactNode } from "react";
import { Reveal } from "@/lib/motion";
import { cn } from "@/utils/cn";

interface Props {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export default function SectionHead({
  eyebrow,
  title,
  lede,
  tone = "light",
  align = "left",
  className,
}: Props) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <Reveal>
        <p
          className={cn(
            "flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.28em]",
            align === "center" && "justify-center",
            dark ? "text-gold-400" : "text-gold-600"
          )}
        >
          <span className={cn("h-px w-8", dark ? "bg-gold-500/60" : "bg-gold-600/50")} aria-hidden />
          {eyebrow}
          {align === "center" && <span className={cn("h-px w-8", dark ? "bg-gold-500/60" : "bg-gold-600/50")} aria-hidden />}
        </p>
      </Reveal>
      <Reveal delay={100}>
        <h2
          className={cn(
            "mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.9rem]",
            dark ? "text-cream-50" : "text-navy-900"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {lede && (
        <Reveal delay={200}>
          <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-cream-100/70" : "text-ink-600")}>
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}
