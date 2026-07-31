import { BadgeCheck, Hourglass } from "lucide-react";
import { useCountdown } from "@/lib/motion";
import { cn } from "@/utils/cn";

function Tile({ value, label }: { value: number; label: string }) {
  const v = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="glass-gold relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl sm:h-16 sm:w-16">
        <span key={v} className="animate-tick font-display text-2xl font-bold tabular-nums text-gold-200 sm:text-3xl">
          {v}
        </span>
      </div>
      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-cream-100/60">{label}</span>
    </div>
  );
}

export default function Countdown({ className }: { className?: string }) {
  const t = useCountdown();

  if (t.expired) {
    return (
      <div className={cn("glass-gold flex items-center gap-3 rounded-2xl px-5 py-4", className)}>
        <BadgeCheck className="h-8 w-8 shrink-0 text-gold-400" aria-hidden />
        <div>
          <p className="font-display text-lg font-bold text-cream-50">Constitution in force</p>
          <p className="text-sm text-cream-100/70">Ratified by the members · 24 May 2026</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("glass rounded-2xl p-5", className)}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-300">
          <Hourglass className="h-4 w-4" aria-hidden /> Ratification poll closes
        </p>
        <p className="text-[11px] font-semibold text-cream-100/60">31 May 2026 · 11:59 PM</p>
      </div>
      <div className="flex items-start justify-between gap-1 sm:gap-2">
        <Tile value={t.days} label="Days" />
        <span className="pt-3 font-display text-2xl text-gold-500/60 sm:pt-4">:</span>
        <Tile value={t.hours} label="Hours" />
        <span className="pt-3 font-display text-2xl text-gold-500/60 sm:pt-4">:</span>
        <Tile value={t.minutes} label="Min" />
        <span className="pt-3 font-display text-2xl text-gold-500/60 sm:pt-4">:</span>
        <Tile value={t.seconds} label="Sec" />
      </div>
    </div>
  );
}
