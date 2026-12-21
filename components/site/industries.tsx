"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, CircleAlert, Smile } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button, buttonClass } from "@/components/ui/button";
import { PreviewLabel } from "@/components/ui/badge";
import { IndustryWorkflow } from "@/components/industries/workflow";
import { industries, type IndustryId } from "@/lib/data/industries";
import { INDUSTRY_EVENT } from "@/lib/industry-select";
import { requestDemo } from "@/lib/demo-request";
import { cn } from "@/lib/utils";

export function Industries() {
  const [active, setActive] = useState<IndustryId>(industries[0].id);
  const reduce = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const onSelect = (e: Event) => setActive((e as CustomEvent<IndustryId>).detail);
    window.addEventListener(INDUSTRY_EVENT, onSelect);
    return () => window.removeEventListener(INDUSTRY_EVENT, onSelect);
  }, []);

  const ind = industries.find((i) => i.id === active)!;

  const onKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const n = industries.length;
    const map: Record<string, number> = { ArrowRight: idx + 1, ArrowDown: idx + 1, ArrowLeft: idx - 1, ArrowUp: idx - 1, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = (map[e.key] + n) % n;
    setActive(industries[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="solutions" aria-labelledby="solutions-title" className="bg-surface py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          id="solutions-title"
          eyebrow="Industries we serve"
          title="Fleet Management for Your Business"
          subtitle="Choose your industry and see, step by step, how PulseFleet runs a working day — who does what, and what everyone sees."
        />

        {/* industry tabs */}
        <div role="tablist" aria-label="Industries" className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-2 rounded-2xl border border-line bg-white p-1.5 shadow-card">
          {industries.map((i, idx) => {
            const selected = i.id === active;
            return (
              <button
                key={i.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                role="tab"
                id={`tab-${i.id}`}
                aria-selected={selected}
                aria-controls={`panel-${i.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i.id)}
                onKeyDown={(e) => onKeyDown(e, idx)}
                className={cn(
                  "relative flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-center transition-colors sm:flex-row sm:justify-center sm:gap-2.5 sm:px-4",
                  selected ? "text-white" : "text-heading/75 hover:bg-surface hover:text-heading",
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="industry-tab-bg"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 36 }}
                    className="absolute inset-0 rounded-xl bg-navy"
                  />
                )}
                <i.icon aria-hidden className="relative h-5 w-5" />
                <span className="relative text-[13px] font-semibold leading-tight sm:text-sm">
                  <span className="sm:hidden">{i.shortName}</span>
                  <span className="hidden sm:inline">{i.name}</span>
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={ind.id}
            role="tabpanel"
            id={`panel-${ind.id}`}
            aria-labelledby={`tab-${ind.id}`}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mt-14"
          >
            {/* intro */}
            <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal">{ind.audience}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-[34px] sm:leading-tight">{ind.headline}</h3>
                <p className="mt-3 text-lg leading-relaxed">{ind.description}</p>
              </div>
              <div className="flex gap-3 rounded-xl border border-line bg-white p-4">
                <CircleAlert aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
                <p className="text-sm leading-relaxed">
                  <span className="font-semibold text-heading">The problem today. </span>
                  {ind.problem}
                </p>
              </div>
            </div>

            {/* step-by-step workflow */}
            <div className="mt-12 rounded-3xl border border-line bg-white/60 p-5 sm:p-8 lg:p-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 lg:mb-2">
                <h4 className="text-lg font-semibold">How it works, step by step</h4>
                <PreviewLabel text="Product preview · sample data" />
              </div>
              <IndustryWorkflow key={ind.id} industryId={ind.id} />
            </div>

            {/* features + end user + CTAs */}
            <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-12">
              <div>
                <h4 className="text-sm font-semibold">Everything included for {ind.shortName.toLowerCase()}</h4>
                <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {ind.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={2.5} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="flex gap-3 rounded-xl border-l-2 border-teal bg-white p-4">
                  <Smile aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                  <p className="text-sm leading-relaxed">
                    <span className="font-semibold text-heading">For {ind.endUser.who.toLowerCase()}: </span>
                    {ind.endUser.text}
                  </p>
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link href={`/solutions/${ind.slug}`} className={buttonClass("primary", "md")}>
                    {ind.cta} <ArrowRight aria-hidden className="h-4 w-4" />
                  </Link>
                  <Button variant="secondary" onClick={() => requestDemo({ industry: ind.id })}>
                    Book a demo for {ind.shortName.toLowerCase()}
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
