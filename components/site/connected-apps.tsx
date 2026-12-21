"use client";

import { useEffect, useState } from "react";
import { useReducedMotion, motion } from "framer-motion";
import { ArrowRight, BellRing, Check, ChevronRight, MapPin, Monitor, Navigation, Pause, Play, Smartphone, UserRound, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { PreviewLabel } from "@/components/ui/badge";
import { PhoneFrame } from "@/components/visuals/device-frames";
import { cn } from "@/lib/utils";

const apps = [
  {
    id: "admin",
    icon: Monitor,
    title: "Admin web dashboard",
    who: "For business owners and fleet managers",
    points: ["Manage vehicles and drivers", "Monitor live operations", "Assign trips", "Track expenses", "Generate reports"],
  },
  {
    id: "driver",
    icon: Smartphone,
    title: "Driver mobile app",
    who: "For drivers and field staff",
    points: ["View assigned trips", "Start and complete trips", "Follow assigned routes", "Report incidents", "Submit expenses", "Confirm pickups and deliveries"],
  },
  {
    id: "customer",
    icon: Users,
    title: "Customer mobile experience",
    who: "For parents, travellers and customers",
    points: ["Live vehicle tracking", "Estimated arrival time", "Journey notifications", "Pickup and drop updates", "Booking or shipment status"],
  },
] as const;

const steps = ["Admin assigns a trip", "Driver starts the trip", "Customer gets an update"];

export function ConnectedApps() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || reduce) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % 3), 3200);
    return () => window.clearInterval(t);
  }, [playing, reduce]);

  const go = (i: number) => {
    setStep(i);
    setPlaying(false);
  };

  return (
    <section id="apps" aria-labelledby="apps-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          id="apps-title"
          eyebrow="Connected applications"
          title="One Platform for Everyone Involved"
          subtitle="The office, the driver and the person waiting all see the same trip — each in the app made for them."
        />

        {/* flow controls */}
        <div className="mx-auto mt-10 flex max-w-3xl flex-col items-stretch gap-2 sm:flex-row sm:items-center">
          <ol className="grid flex-1 gap-2 sm:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={step === i ? "step" : undefined}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left text-[13px] font-semibold transition-colors",
                    step === i ? "border-brand bg-brand-50 text-brand" : step > i ? "border-line bg-white text-heading" : "border-line bg-white text-heading/60",
                  )}
                >
                  <span className={cn("grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px]", step >= i ? "bg-brand text-white" : "bg-surface text-body")}>
                    {step > i ? <Check aria-hidden className="h-3 w-3" /> : i + 1}
                  </span>
                  {s}
                </button>
              </li>
            ))}
          </ol>
          {!reduce && (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-line px-3 text-[13px] font-semibold text-heading hover:bg-surface"
              aria-label={playing ? "Pause the flow animation" : "Play the flow animation"}
            >
              {playing ? <Pause aria-hidden className="h-4 w-4" /> : <Play aria-hidden className="h-4 w-4" />}
              <span className="sm:hidden">{playing ? "Pause" : "Play"}</span>
            </button>
          )}
        </div>
        <p className="sr-only" aria-live="polite">Step {step + 1}: {steps[step]}</p>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.35fr_auto_1fr_auto_1fr] lg:gap-4">
          {/* admin */}
          <DeviceColumn app={apps[0]} active={step === 0}>
            <div className="overflow-hidden rounded-xl border border-line bg-white shadow-float">
              <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2" aria-hidden>
                <span className="h-2 w-2 rounded-full bg-slate-300" /><span className="h-2 w-2 rounded-full bg-slate-300" /><span className="h-2 w-2 rounded-full bg-slate-300" />
                <span className="ml-2 text-[10px] text-slate-400">Trips · New assignment</span>
              </div>
              <div className="space-y-2.5 p-3.5 text-[12px]">
                <Row label="Trip" value="TRP-24118 · Morning Route 4" />
                <Row label="Vehicle" value="School Bus 12 · WB 02 AK 4821" />
                <Row label="Driver" value="Rakesh Mondal" />
                <Row label="Stops" value="5 stops · 38 students" />
                <div className="flex items-center justify-between pt-1">
                  <span className={cn("text-[11px] font-semibold", step >= 0 ? "text-teal" : "text-slate-400")}>
                    {step === 0 ? "Sending to driver…" : "Assigned · 7:02 AM"}
                  </span>
                  <span className={cn("rounded-md px-3 py-1.5 text-[11px] font-semibold text-white transition-colors", step === 0 ? "bg-brand" : "bg-teal")}>
                    {step === 0 ? "Assign trip" : "Assigned"}
                  </span>
                </div>
              </div>
            </div>
          </DeviceColumn>

          <Connector active={step >= 1} />

          {/* driver */}
          <DeviceColumn app={apps[1]} active={step === 1}>
            <PhoneFrame className="mx-auto w-[190px]" label="Driver app preview">
              <div className="space-y-2 px-3 pb-3">
                <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">Driver app</p>
                <div className="rounded-lg border border-line p-2">
                  <p className="text-[11px] font-bold text-heading">New trip assigned</p>
                  <p className="text-[10px] text-body">Morning Route 4 · 5 stops</p>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-body">
                  <MapPin aria-hidden className="h-3 w-3 text-brand" /> First stop: Lake Gardens
                </div>
                <span className={cn("block rounded-md py-1.5 text-center text-[11px] font-semibold text-white transition-colors", step >= 1 ? "bg-teal" : "bg-brand")}>
                  {step >= 1 ? "Trip started · 7:05 AM" : "Start trip"}
                </span>
                <span className="block rounded-md border border-line py-1 text-center text-[10px] font-semibold text-heading">Report incident</span>
              </div>
            </PhoneFrame>
          </DeviceColumn>

          <Connector active={step >= 2} />

          {/* customer */}
          <DeviceColumn app={apps[2]} active={step === 2}>
            <PhoneFrame className="mx-auto w-[190px]" label="Customer app preview">
              <div className="space-y-2 px-3 pb-3">
                <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">Parent app</p>
                <motion.div
                  key={step >= 2 ? "on" : "off"}
                  initial={reduce ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn("rounded-lg p-2 ring-1", step >= 2 ? "bg-brand-50 ring-brand/20" : "bg-surface ring-line")}
                >
                  <p className="flex items-center gap-1 text-[9px] font-semibold text-slate-500">
                    <BellRing aria-hidden className="h-3 w-3 text-brand" /> {step >= 2 ? "Just now" : "Waiting for trip"}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold leading-snug text-heading">
                    {step >= 2 ? "School Bus 12 has started. Expected at your stop by 7:22 AM." : "You’ll be notified when the bus leaves."}
                  </p>
                </motion.div>
                <div className="flex items-center justify-between text-[10px] text-body">
                  <span className="flex items-center gap-1"><Navigation aria-hidden className="h-3 w-3" /> {step >= 2 ? "Live" : "—"}</span>
                  <span className="flex items-center gap-1"><UserRound aria-hidden className="h-3 w-3" /> Rakesh M.</span>
                </div>
              </div>
            </PhoneFrame>
          </DeviceColumn>
        </div>

        <div className="mt-10 flex justify-center">
          <PreviewLabel text="Proposed apps · sample data" />
        </div>
      </div>
    </section>
  );
}

function DeviceColumn({ app, active, children }: { app: (typeof apps)[number]; active: boolean; children: React.ReactNode }) {
  return (
    <div className={cn("rounded-2xl p-3 transition-[background-color,box-shadow] duration-300 sm:p-4", active ? "bg-surface ring-1 ring-brand/25" : "bg-transparent")}>
      <div className="min-h-[220px]">{children}</div>
      <div className="mt-6 px-1">
        <div className="flex items-center gap-2">
          <app.icon aria-hidden className="h-[18px] w-[18px] text-brand" />
          <h3 className="text-base font-semibold">{app.title}</h3>
        </div>
        <p className="mt-1 text-[13px]">{app.who}</p>
        <ul className="mt-3 space-y-1.5">
          {app.points.map((p) => (
            <li key={p} className="flex items-start gap-2 text-[13px]">
              <ChevronRight aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Connector({ active }: { active: boolean }) {
  return (
    <div aria-hidden className="flex justify-center lg:h-[220px] lg:items-center">
      <span className={cn("grid h-9 w-9 rotate-90 place-items-center rounded-full border transition-colors duration-300 lg:rotate-0", active ? "border-brand bg-brand text-white" : "border-line bg-white text-slate-400")}>
        <ArrowRight className="h-4 w-4" />
      </span>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 border-b border-line pb-2 last:border-0">
      <span className="text-slate-400">{label}</span>
      <span className="truncate font-semibold text-heading">{value}</span>
    </div>
  );
}
