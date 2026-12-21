import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function PhoneFrame({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  return (
    <div className={cn("relative rounded-[28px] bg-[#0F172A] p-[6px] shadow-float", className)} role="img" aria-label={label}>
      <div className="relative h-full overflow-hidden rounded-[23px] bg-white">
        <div className="flex items-center justify-between px-4 pt-2 pb-1 text-[9px] font-semibold text-heading" aria-hidden>
          <span>9:41</span>
          <span className="h-3.5 w-14 rounded-full bg-[#0F172A]" />
          <span className="flex gap-0.5">
            <span className="h-2 w-0.5 rounded bg-heading" />
            <span className="h-2 w-0.5 rounded bg-heading" />
            <span className="h-2 w-0.5 rounded bg-heading/40" />
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

export function BrowserFrame({ children, className, title = "PulseFleet · Admin dashboard" }: { children: ReactNode; className?: string; title?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-line bg-white shadow-float", className)}>
      <div className="flex items-center gap-3 border-b border-line bg-surface px-3 py-2" aria-hidden>
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        </div>
        <div className="mx-auto w-full max-w-60 truncate rounded-md border border-line bg-white px-2 py-0.5 text-center text-[10px] text-slate-400">{title}</div>
        <div className="w-10" />
      </div>
      {children}
    </div>
  );
}
