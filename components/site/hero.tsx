"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bell, MapPinned, Wallet, Clock3, Gauge, LayoutDashboard, MapPin, Navigation, Route as RouteIcon, Search, UserRound } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { PreviewLabel } from "@/components/ui/badge";
import { FleetMap } from "@/components/visuals/fleet-map";
import { PhoneFrame } from "@/components/visuals/device-frames";
import { industries } from "@/lib/data/industries";
import { fleetStats, routes, statusMeta, vehicles, type VehicleStatus } from "@/lib/data/fleet";
import { selectIndustry } from "@/lib/industry-select";
import { cn } from "@/lib/utils";

const promises = [
  { icon: MapPinned, text: "Live location of every vehicle" },
  { icon: Bell, text: "Automatic alerts to parents & customers" },
  { icon: Wallet, text: "Trips, fuel & expenses in one place" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-navy text-[#D5E3DC]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(180deg,black,transparent_80%)]" />
      {/* road stripe along the bottom of the band */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-[repeating-linear-gradient(90deg,#FFC72C_0_48px,transparent_48px_80px)] opacity-80" />

      <div className="container-page relative grid items-center gap-12 pt-12 pb-20 md:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12 lg:pt-20 lg:pb-28">
        <div className="max-w-xl">
          <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[13px] font-semibold text-white">
            <span aria-hidden className="h-2 w-2 rounded-full bg-signal" />
            GPS tracking + fleet management app
          </motion.p>
          <motion.h1 {...fade(0.05)} id="hero-title" className="mt-5 text-[34px] font-extrabold leading-[1.06] text-white min-[400px]:text-[38px] sm:text-5xl xl:text-[54px]">
            See every bus, truck and car on <span className="text-signal">one live map.</span>
          </motion.h1>
          <motion.p {...fade(0.12)} className="mt-6 text-lg leading-relaxed">
            PulseFleet tracks your vehicles by GPS and runs your daily fleet work in one app: trips, drivers, fuel and expenses. Parents and customers see where their bus or shipment is on their own phone, so they don’t need to call you.
          </motion.p>

          <motion.ul {...fade(0.16)} className="mt-7 grid gap-3 sm:grid-cols-3">
            {promises.map((p) => (
              <li key={p.text} className="flex items-start gap-2.5 rounded-xl bg-white/[0.06] p-3 text-[14px] font-medium leading-snug text-white sm:flex-col sm:gap-2">
                <p.icon aria-hidden className="h-5 w-5 shrink-0 text-signal" />
                {p.text}
              </li>
            ))}
          </motion.ul>

          <motion.div {...fade(0.2)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#book-demo" size="lg">
              Book a Free Demo <ArrowRight aria-hidden className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/#product" size="lg" variant="secondary" className="border-white/25 bg-transparent text-white hover:border-white/50 hover:bg-white/10">
              See the dashboard
            </ButtonLink>
          </motion.div>

          <motion.div {...fade(0.24)} className="mt-9">
            <p className="text-[13px] font-semibold text-white/60">Made for</p>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {industries.map((ind) => (
                <li key={ind.id}>
                  <a
                    href="/#solutions"
                    onClick={(e) => {
                      e.preventDefault();
                      selectIndustry(ind.id, true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-[13px] font-medium text-white transition-colors hover:border-signal hover:text-signal"
                  >
                    <ind.icon aria-hidden className="h-3.5 w-3.5 text-signal" />
                    {ind.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative sm:pb-0 lg:pl-4"
        >
          <HeroDashboard />
          <ParentPhone />
        </motion.div>
      </div>
    </section>
  );
}

type Filter = "all" | VehicleStatus;

function HeroDashboard() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState("v1");
  const shown = vehicles.filter((v) => filter === "all" || v.status === filter);
  const selected = vehicles.find((v) => v.id === selectedId) ?? shown[0];

  const stats: { id: Filter; label: string; value: number; dot: string }[] = [
    { id: "all", label: "Total Vehicles", value: fleetStats.total, dot: "#0F172A" },
    { id: "on-trip", label: "On Trip", value: fleetStats.onTrip, dot: statusMeta["on-trip"].color },
    { id: "available", label: "Available", value: fleetStats.available, dot: statusMeta.available.color },
    { id: "maintenance", label: "Maintenance", value: fleetStats.maintenance, dot: statusMeta.maintenance.color },
  ];

  const pick = (f: Filter) => {
    setFilter(f);
    const first = vehicles.find((v) => f === "all" || v.status === f);
    if (first && !(f === "all" || selected?.status === f)) setSelectedId(first.id);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-float">
      {/* app bar */}
      <div className="flex items-center gap-3 border-b border-line px-3 py-2.5 sm:px-4">
        <span className="flex items-center gap-2 text-[13px] font-semibold text-heading">
          <LayoutDashboard aria-hidden className="h-4 w-4 text-brand" /> Live Operations
        </span>
        <span className="hidden items-center gap-1.5 rounded-md border border-line px-2 py-1 text-[11px] text-slate-400 sm:flex">
          <Search aria-hidden className="h-3 w-3" /> Search vehicle or driver
        </span>
        <span className="ml-auto flex items-center gap-1.5 text-[11px] font-semibold text-teal">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
          </span>
          Live
        </span>
        <Bell aria-hidden className="h-4 w-4 text-slate-400" />
      </div>

      {/* status filters / stats */}
      <div role="group" aria-label="Filter vehicles by status" className="grid grid-cols-2 gap-px border-b border-line bg-line sm:grid-cols-4">
        {stats.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={filter === s.id}
            onClick={() => pick(s.id)}
            className={cn("bg-white px-3 py-2.5 text-left transition-colors hover:bg-surface sm:px-4", filter === s.id && "bg-surface")}
          >
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-body">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: s.dot }} />
              {s.label}
            </span>
            <span className={cn("mt-0.5 block text-xl font-bold tabular-nums text-heading", filter === s.id && "text-brand")}>{s.value}</span>
          </button>
        ))}
      </div>

      {/* map + details */}
      <div className="relative">
        <div className="aspect-[640/420] w-full">
          <FleetMap vehicles={shown} selectedId={selected?.id} onSelect={setSelectedId} />
        </div>
        <div className="absolute left-3 top-3">
          <PreviewLabel className="bg-amber-50/95" />
        </div>
        <p className="absolute bottom-2 right-3 rounded bg-white/85 px-1.5 py-0.5 text-[10px] text-slate-500">
          Showing {shown.length} of {filter === "all" ? fleetStats.total : stats.find((s) => s.id === filter)!.value} vehicles · map not to scale
        </p>

        {selected && (
          <div className="border-t border-line bg-white p-3 sm:absolute sm:right-3 sm:top-3 sm:w-[212px] sm:rounded-xl sm:border sm:p-3.5 sm:shadow-float">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[13px] font-semibold text-heading">{selected.name}</p>
                <p className="font-mono text-[11px] text-body">{selected.reg}</p>
              </div>
              <span className={cn("rounded-md px-1.5 py-0.5 text-[10px] font-semibold ring-1 ring-inset", statusMeta[selected.status].badge)}>
                {statusMeta[selected.status].label}
              </span>
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2.5 text-[11px] sm:grid-cols-1">
              <Detail icon={Gauge} label="Current speed" value={`${selected.speed} km/h`} />
              <Detail icon={UserRound} label="Driver" value={selected.driver} />
              <Detail
                icon={RouteIcon}
                label="Route"
                value={selected.routeId ? routes[selected.routeId].label : selected.from}
              />
              <Detail icon={Clock3} label="Last updated" value={selected.updated} />
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}

function Detail({ icon: Icon, label, value }: { icon: typeof Gauge; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <Icon aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
      <div className="min-w-0">
        <dt className="text-slate-400">{label}</dt>
        <dd className="truncate font-semibold text-heading">{value}</dd>
      </div>
    </div>
  );
}

function ParentPhone() {
  return (
    <div className="relative mx-auto -mt-6 w-[180px] sm:absolute sm:-bottom-10 sm:-left-8 sm:mx-0 sm:mt-0 sm:w-[172px] lg:-left-10">
      <PhoneFrame label="Parent app preview: School Bus 12 arriving in 8 minutes, 2.4 kilometres away">
        <div className="px-3 pb-3">
          <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">Parent app</p>
          <div className="relative mt-1.5 h-[70px] overflow-hidden rounded-lg bg-[#EEF3F8]">
            <svg viewBox="0 0 160 70" className="h-full w-full" aria-hidden>
              <path d="M-5 50 C 40 45, 60 20, 100 26 S 150 14, 170 10" stroke="white" strokeWidth="7" fill="none" />
              <path d="M10 48 C 40 45, 60 20, 100 26 S 130 18, 140 15" stroke="#12704A" strokeWidth="3" fill="none" strokeLinecap="round" />
              <circle cx="40" cy="42" r="6" fill="#F2B705" stroke="white" strokeWidth="2" />
              <path d="M140 15 c-3 -4 -4 -6 -4 -8 a4 4 0 1 1 8 0 c0 2 -1 4 -4 8z" fill="#0F172A" />
            </svg>
          </div>
          <p className="mt-2 text-[13px] font-bold leading-tight text-heading">School Bus 12</p>
          <p className="text-[11px] font-semibold text-teal">Arriving in 8 minutes</p>
          <div className="mt-1.5 flex items-center justify-between text-[10px] text-body">
            <span className="flex items-center gap-1"><Navigation aria-hidden className="h-3 w-3" /> 2.4 km away</span>
            <span className="flex items-center gap-1"><MapPin aria-hidden className="h-3 w-3" /> Stop 4</span>
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}

