"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Pause, Play, UserRound } from "lucide-react";
import { PhoneFrame } from "@/components/visuals/device-frames";
import { getIndustry, type IndustryId, type StepVisual } from "@/lib/data/industries";
import { cn } from "@/lib/utils";

const AUTO_MS = 4500;

/**
 * Step-by-step workflow for one industry: a horizontal stepper on large
 * screens, a vertical timeline on small ones, and a detail panel with a
 * product preview for the active step.
 */
export function IndustryWorkflow({ industryId }: { industryId: IndustryId }) {
  const industry = getIndustry(industryId)!;
  const steps = industry.steps;
  const n = steps.length;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // only auto-advance while visible
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || reduce || !inView) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [active, auto, reduce, inView, n]);

  const go = (i: number) => {
    setActive((i + n) % n);
    setAuto(false);
  };

  const step = steps[active];
  const pct = n > 1 ? active / (n - 1) : 0;

  return (
    <div ref={rootRef}>
      {/* ---------- horizontal stepper (lg+) ---------- */}
      <ol className="relative hidden pt-16 lg:grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }} aria-label={`How PulseFleet works for ${industry.shortName.toLowerCase()}`}>
        {/* track + progress */}
        <span aria-hidden className="absolute top-[calc(4rem+27px)] h-[3px] rounded-full bg-line" style={{ left: `${50 / n}%`, right: `${50 / n}%` }} />
        <span
          aria-hidden
          className="absolute top-[calc(4rem+27px)] h-[3px] rounded-full bg-teal transition-[width] duration-500 ease-out motion-reduce:transition-none"
          style={{ left: `${50 / n}%`, width: `calc(${pct} * (100% - ${100 / n}%))` }}
        />
        {steps.map((s, i) => {
          const done = i < active;
          const isActive = i === active;
          return (
            <li key={s.title} className="relative flex flex-col items-center px-3 text-center">
              {isActive && (
                <motion.span
                  layoutId={`pill-${industry.id}`}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                  className="absolute -top-14 z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-3.5 py-2 text-[13px] font-semibold text-white shadow-[0_10px_24px_-8px_rgb(37_99_235/0.6)]"
                >
                  <s.icon aria-hidden className="h-4 w-4" />
                  {s.tag}
                  <span aria-hidden className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 rounded-[2px] bg-brand" />
                </motion.span>
              )}
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={isActive ? "step" : undefined}
                aria-label={`Step ${i + 1}: ${s.title}${done ? " (done)" : ""}`}
                className="group flex flex-col items-center rounded-xl"
              >
                <span
                  className={cn(
                    "relative z-[1] grid h-14 w-14 place-items-center rounded-full border-2 text-base font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-300",
                    done && "border-teal bg-teal text-white",
                    isActive && "scale-110 border-brand bg-brand text-white shadow-[0_0_0_8px_rgb(37_99_235/0.12)]",
                    !done && !isActive && "border-line bg-white text-slate-400 group-hover:border-slate-300 group-hover:text-heading",
                  )}
                >
                  {done ? <Check aria-hidden className="h-6 w-6" strokeWidth={3} /> : isActive ? <s.icon aria-hidden className="h-6 w-6" /> : i + 1}
                </span>
                <span className={cn("mt-5 text-[17px] font-semibold transition-colors", isActive ? "text-heading" : "text-heading/80 group-hover:text-heading")}>{s.title}</span>
                <span className="mt-2 text-[14px] leading-relaxed text-body">{s.summary}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* ---------- vertical timeline (< lg) ---------- */}
      <ol className="relative space-y-1 lg:hidden" aria-label={`How PulseFleet works for ${industry.shortName.toLowerCase()}`}>
        <span aria-hidden className="absolute bottom-6 left-[21px] top-6 w-[2px] bg-line" />
        {steps.map((s, i) => {
          const done = i < active;
          const isActive = i === active;
          return (
            <li key={s.title} className="relative">
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={isActive ? "step" : undefined}
                className={cn("flex w-full items-start gap-4 rounded-xl p-1.5 pr-3 text-left transition-colors", isActive && "bg-brand-50")}
              >
                <span
                  className={cn(
                    "relative z-[1] grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full border-2 text-sm font-semibold",
                    done && "border-teal bg-teal text-white",
                    isActive && "border-brand bg-brand text-white",
                    !done && !isActive && "border-line bg-white text-slate-400",
                  )}
                >
                  {done ? <Check aria-hidden className="h-4 w-4" strokeWidth={3} /> : isActive ? <s.icon aria-hidden className="h-4 w-4" /> : i + 1}
                </span>
                <span className="pt-1.5">
                  <span className="block text-[15px] font-semibold text-heading">{s.title}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-body">{s.summary}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* ---------- detail panel ---------- */}
      <div className="mt-8 rounded-2xl border border-line bg-white shadow-card lg:mt-12">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${industry.id}-${active}`}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid items-center gap-8 p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:p-10"
            aria-live="polite"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[13px] font-semibold text-brand">
                  Step {active + 1} of {n}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-[12px] font-semibold text-heading ring-1 ring-line">
                  <UserRound aria-hidden className="h-3.5 w-3.5 text-slate-400" /> {step.actor}
                </span>
              </div>
              <h4 className="mt-3 text-2xl font-semibold tracking-tight">{step.title}</h4>
              <p className="mt-2 text-base leading-relaxed">{step.summary}</p>
              <ul className="mt-5 space-y-2.5">
                {step.details.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-[15px]">
                    <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={2.5} />
                    {d}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex items-center gap-2">
                <button type="button" onClick={() => go(active - 1)} aria-label="Previous step" className="grid h-10 w-10 place-items-center rounded-lg border border-line text-heading hover:bg-surface">
                  <ChevronLeft aria-hidden className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => go(active + 1)} className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line px-3.5 text-sm font-semibold text-heading hover:bg-surface">
                  {active === n - 1 ? "Start again" : "Next step"} <ChevronRight aria-hidden className="h-4 w-4" />
                </button>
                {!reduce && (
                  <button
                    type="button"
                    onClick={() => setAuto((a) => !a)}
                    aria-label={auto ? "Pause automatic steps" : "Play steps automatically"}
                    className="ml-1 grid h-10 w-10 place-items-center rounded-lg text-slate-400 hover:bg-surface hover:text-heading"
                  >
                    {auto ? <Pause aria-hidden className="h-4 w-4" /> : <Play aria-hidden className="h-4 w-4" />}
                  </button>
                )}
              </div>
            </div>
            <div className="flex justify-center rounded-xl bg-surface p-5 sm:p-8">
              <VisualPreview v={step.visual} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const toneText = { blue: "text-brand", teal: "text-teal", amber: "text-amber-700", rose: "text-rose" } as const;
const toneBox = {
  blue: "bg-brand-50 text-brand-600 ring-brand/20",
  teal: "bg-teal-50 text-teal ring-teal/20",
  amber: "bg-amber-50 text-amber-800 ring-amber-600/20",
  rose: "bg-rose-50 text-rose ring-rose/20",
} as const;

function VisualPreview({ v }: { v: StepVisual }) {
  if (v.kind === "phone") {
    return (
      <PhoneFrame className="w-[230px]" label={`${v.app} preview: ${v.title}`}>
        <div className="space-y-2.5 px-3.5 pb-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{v.app}</p>
          <div className="rounded-xl bg-surface p-3 ring-1 ring-line">
            <p className="text-[13px] font-semibold leading-snug text-heading">{v.title}</p>
          </div>
          <dl className="space-y-1.5">
            {v.lines.map((l) => (
              <div key={l.label} className="flex items-center justify-between gap-2 rounded-lg border border-line px-2.5 py-2 text-[11px]">
                <dt className="text-slate-400">{l.label}</dt>
                <dd className={cn("text-right font-semibold", l.tone ? toneText[l.tone] : "text-heading")}>{l.value}</dd>
              </div>
            ))}
          </dl>
          {v.button && <span className="block rounded-lg bg-brand py-2 text-center text-[12px] font-semibold text-white">{v.button}</span>}
        </div>
      </PhoneFrame>
    );
  }
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border border-line bg-white shadow-float" role="img" aria-label={`Admin dashboard preview: ${v.title}`}>
      <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2" aria-hidden>
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="ml-2 text-[10px] text-slate-400">PulseFleet · Dashboard</span>
      </div>
      <div className="p-4">
        <p className="text-sm font-semibold text-heading">{v.title}</p>
        <dl className="mt-3 divide-y divide-line">
          {v.rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between gap-3 py-2.5 text-[13px]">
              <dt className="text-body">{r.label}</dt>
              <dd className={cn("text-right font-semibold", r.tone ? cn("rounded-md px-2 py-0.5 text-[12px] ring-1 ring-inset", toneBox[r.tone]) : "text-heading")}>{r.value}</dd>
            </div>
          ))}
        </dl>
        {v.note && <p className={cn("mt-3 rounded-md px-2.5 py-2 text-[12px] ring-1 ring-inset", toneBox[v.note.tone])}>{v.note.text}</p>}
      </div>
    </div>
  );
}
