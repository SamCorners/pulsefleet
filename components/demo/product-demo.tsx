"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BarChart3, CalendarClock, ClipboardList, Download, FileWarning, Fuel, Gauge, Link2, LocateFixed, MapPin, Route as RouteIcon,
  Search, Truck, UserRound, Users, Wrench, Clock3, AlertTriangle, Check,
} from "lucide-react";
import {
  Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend,
} from "recharts";
import { SectionHeading } from "@/components/ui/section-heading";
import { PreviewLabel } from "@/components/ui/badge";
import { FleetMap } from "@/components/visuals/fleet-map";
import {
  documents, drivers, driverScores, expenseSplit, fleetStats, fuelFlags, fuelWeek, maintenance, routes, statusMeta, trips,
  utilization30, vehicleExpenses, vehicles, type Vehicle, type VehicleStatus,
} from "@/lib/data/fleet";
import { cn, inr } from "@/lib/utils";

const TABS = [
  { id: "live", label: "Live Tracking", icon: LocateFixed },
  { id: "vehicles", label: "Vehicles", icon: Truck },
  { id: "drivers", label: "Drivers", icon: Users },
  { id: "trips", label: "Trips", icon: ClipboardList },
  { id: "fuel", label: "Fuel & Expenses", icon: Fuel },
  { id: "maintenance", label: "Maintenance", icon: Wrench },
  { id: "reports", label: "Reports", icon: BarChart3 },
] as const;
type TabId = (typeof TABS)[number]["id"];

const C = { blue: "#12704A", teal: "#3E7CB1", violet: "#7C3AED", amber: "#D97706", grid: "#E5E1D6", axis: "#94A3B8" };

export function ProductDemo() {
  const [tab, setTab] = useState<TabId>("live");
  const [selectedId, setSelectedId] = useState("v1");
  const reduce = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const selected = vehicles.find((v) => v.id === selectedId)!;

  const onKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const n = TABS.length;
    const map: Record<string, number> = { ArrowDown: idx + 1, ArrowRight: idx + 1, ArrowUp: idx - 1, ArrowLeft: idx - 1, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = (map[e.key] + n) % n;
    setTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  const openVehicle = (id: string) => {
    setSelectedId(id);
  };

  return (
    <section id="product" aria-labelledby="product-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          id="product-title"
          eyebrow="Product tour"
          title="See Your Entire Fleet in One Place"
          subtitle="Click through the dashboard below. Pick a vehicle, switch modules and explore the kind of information PulseFleet is being built to show."
        />

        <div className="mt-12 overflow-hidden rounded-2xl border border-line bg-white shadow-float">
          {/* top bar */}
          <div className="flex flex-wrap items-center gap-3 border-b border-line bg-white px-4 py-3">
            <span className="text-sm font-semibold text-heading">PulseFleet Dashboard</span>
            <span className="hidden text-[12px] text-slate-400 sm:inline">· Kolkata branch · Today</span>
            <PreviewLabel className="ml-auto" />
          </div>

          <div className="grid lg:grid-cols-[200px_minmax(0,1fr)]">
            <div
              role="tablist"
              aria-label="Dashboard modules"
              aria-orientation="vertical"
              className="grid grid-cols-2 gap-1 border-b border-line bg-surface p-2 sm:grid-cols-4 lg:flex lg:flex-col lg:border-b-0 lg:border-r"
            >
              {TABS.map((t, idx) => (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  role="tab"
                  id={`demo-tab-${t.id}`}
                  aria-selected={tab === t.id}
                  aria-controls="demo-panel"
                  tabIndex={tab === t.id ? 0 : -1}
                  onClick={() => setTab(t.id)}
                  onKeyDown={(e) => onKeyDown(e, idx)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-left text-[13px] font-medium transition-colors",
                    tab === t.id ? "bg-white text-brand shadow-card ring-1 ring-line" : "text-heading/75 hover:bg-white/70 hover:text-heading",
                  )}
                >
                  <t.icon aria-hidden className="h-4 w-4 shrink-0" />
                  <span className="truncate">{t.label}</span>
                </button>
              ))}
            </div>

            <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${tab}`} className="min-h-[540px] min-w-0 p-4 sm:p-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={tab}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {tab === "live" && <LiveTracking selected={selected} onSelect={openVehicle} />}
                  {tab === "vehicles" && <VehiclesPanel selected={selected} onSelect={openVehicle} onTrack={() => setTab("live")} />}
                  {tab === "drivers" && <DriversPanel />}
                  {tab === "trips" && <TripsPanel />}
                  {tab === "fuel" && <FuelPanel />}
                  {tab === "maintenance" && <MaintenancePanel />}
                  {tab === "reports" && <ReportsPanel />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-[13px] text-slate-500">
          All names, registration numbers and figures in this preview are fictional and shown for illustration only.
        </p>
      </div>
    </section>
  );
}

/* ---------- shared ---------- */

function StatusBadge({ status }: { status: VehicleStatus }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset", statusMeta[status].badge)}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: statusMeta[status].color }} />
      {statusMeta[status].label}
    </span>
  );
}

function Kpi({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: "amber" | "rose" }) {
  return (
    <div className="rounded-xl border border-line p-3.5">
      <p className="text-[12px] text-body">{label}</p>
      <p className={cn("mt-1 text-xl font-bold tabular-nums text-heading", tone === "amber" && "text-amber-700", tone === "rose" && "text-rose")}>{value}</p>
      {sub && <p className="mt-0.5 text-[11px] text-slate-400">{sub}</p>}
    </div>
  );
}

function PanelTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h3 className="text-base font-semibold">{title}</h3>
      {children}
    </div>
  );
}

function VehicleDetail({ v, onTrack, wide }: { v: Vehicle; onTrack?: () => void; wide?: boolean }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="rounded-xl border border-line p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-heading">{v.name}</p>
          <p className="font-mono text-[12px] text-body">{v.reg} · {v.type}</p>
        </div>
        <StatusBadge status={v.status} />
      </div>
      <dl className={cn("mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-[12px]", wide && "md:grid-cols-4")}>
        {[
          [Gauge, "Speed", `${v.speed} km/h`],
          [UserRound, "Driver", v.driver],
          [RouteIcon, "Route", v.routeId ? routes[v.routeId].label : v.from],
          [Clock3, v.eta ? "ETA" : "Location", v.eta ?? v.from],
          [Fuel, "Fuel level", `${v.fuel}%`],
          [CalendarClock, "Next service", v.nextService],
          [MapPin, "Branch", v.branch],
          [Clock3, "Last updated", v.updated],
        ].map(([Icon, l, val]) => {
          const I = Icon as typeof Gauge;
          return (
            <div key={l as string} className="flex gap-2">
              <I aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
              <div className="min-w-0">
                <dt className="text-slate-400">{l as string}</dt>
                <dd className="truncate font-semibold text-heading">{val as string}</dd>
              </div>
            </div>
          );
        })}
      </dl>
      <div className="mt-4">
        <p className="text-[11px] text-slate-400">Fuel</p>
        <div className="mt-1 h-1.5 rounded-full bg-surface">
          <div className={cn("h-full rounded-full", v.fuel < 35 ? "bg-amber" : "bg-teal")} style={{ width: `${v.fuel}%` }} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {onTrack && (
          <button type="button" onClick={onTrack} className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-brand-600">
            <LocateFixed aria-hidden className="h-3.5 w-3.5" /> Track on map
          </button>
        )}
        {v.status === "on-trip" && (
          <button
            type="button"
            onClick={() => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 2200);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-[12px] font-semibold text-heading hover:bg-surface"
          >
            {copied ? <Check aria-hidden className="h-3.5 w-3.5 text-teal" /> : <Link2 aria-hidden className="h-3.5 w-3.5" />}
            {copied ? "Link created (preview only)" : "Share tracking link"}
          </button>
        )}
      </div>
      <p className="sr-only" aria-live="polite">{copied ? "Tracking link created in preview mode. Nothing was shared." : ""}</p>
    </div>
  );
}

/* ---------- panels ---------- */

function LiveTracking({ selected, onSelect }: { selected: Vehicle; onSelect: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | VehicleStatus>("all");
  const list = useMemo(
    () =>
      vehicles.filter(
        (v) =>
          (status === "all" || v.status === status) &&
          `${v.name} ${v.reg} ${v.driver}`.toLowerCase().includes(q.trim().toLowerCase()),
      ),
    [q, status],
  );
  const filters: { id: "all" | VehicleStatus; label: string }[] = [
    { id: "all", label: "All" },
    { id: "on-trip", label: "On Trip" },
    { id: "available", label: "Available" },
    { id: "maintenance", label: "Maintenance" },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
      <div className="flex min-w-0 flex-col">
        <label className="relative block">
          <span className="sr-only">Search vehicles</span>
          <Search aria-hidden className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search vehicle, reg. or driver"
            className="h-9 w-full rounded-lg border border-line bg-white pl-8 pr-3 text-[13px] text-heading placeholder:text-slate-400 focus:border-brand focus:outline-none"
          />
        </label>
        <div role="group" aria-label="Filter by status" className="mt-2 flex flex-wrap gap-1.5">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={status === f.id}
              onClick={() => setStatus(f.id)}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                status === f.id ? "border-navy bg-navy text-white" : "border-line text-heading hover:bg-surface",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <ul className="mt-3 max-h-[188px] space-y-1 overflow-y-auto pr-1 lg:max-h-[470px]" aria-label="Vehicles">
          {list.map((v) => (
            <li key={v.id}>
              <button
                type="button"
                onClick={() => onSelect(v.id)}
                aria-current={v.id === selected.id}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors",
                  v.id === selected.id ? "border-brand/40 bg-brand-50" : "border-transparent hover:bg-surface",
                )}
              >
                <span aria-hidden className="h-2 w-2 shrink-0 rounded-full" style={{ background: statusMeta[v.status].color }} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold text-heading">{v.name}</span>
                  <span className="block truncate font-mono text-[11px] text-body">{v.reg}</span>
                </span>
                <span className="shrink-0 text-right text-[11px] text-body">{v.status === "on-trip" ? `${v.speed} km/h` : statusMeta[v.status].label}</span>
              </button>
            </li>
          ))}
          {list.length === 0 && <li className="px-2 py-6 text-center text-[13px] text-slate-400">No vehicles match “{q}”.</li>}
        </ul>
        <p className="mt-2 text-[11px] text-slate-400">Showing {list.length} of {fleetStats.total} vehicles in this view</p>
      </div>
      <div className="grid min-w-0 gap-4">
        <div className="relative overflow-hidden rounded-xl border border-line">
          <div className="aspect-[640/420] w-full">
            <FleetMap vehicles={list} selectedId={selected.id} onSelect={onSelect} activeRoutes={["r1", "r2", "r3", "r4", "r5"]} />
          </div>
          <div className="absolute bottom-2 left-2 flex flex-wrap gap-1.5 rounded-lg bg-white/90 px-2 py-1 text-[10px] text-body">
            {(Object.keys(statusMeta) as VehicleStatus[]).map((s) => (
              <span key={s} className="flex items-center gap-1">
                <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: statusMeta[s].color }} />
                {statusMeta[s].label}
              </span>
            ))}
          </div>
        </div>
        <VehicleDetail v={selected} wide />
      </div>
    </div>
  );
}

function VehiclesPanel({ selected, onSelect, onTrack }: { selected: Vehicle; onSelect: (id: string) => void; onTrack: () => void }) {
  const [type, setType] = useState("All types");
  const types = ["All types", ...Array.from(new Set(vehicles.map((v) => v.type)))];
  const list = vehicles.filter((v) => type === "All types" || v.type === type);
  return (
    <div>
      <PanelTitle title={`Vehicles (${fleetStats.total})`}>
        <label className="flex items-center gap-2 text-[12px] text-body">
          Type
          <select value={type} onChange={(e) => setType(e.target.value)} className="h-8 rounded-lg border border-line bg-white px-2 text-[12px] text-heading">
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </PanelTitle>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[560px] text-[13px]">
            <thead className="bg-surface text-left text-[11px] uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-3 py-2.5 font-semibold">Vehicle</th>
                <th className="px-3 py-2.5 font-semibold">Type</th>
                <th className="px-3 py-2.5 font-semibold">Status</th>
                <th className="px-3 py-2.5 font-semibold">Driver</th>
                <th className="px-3 py-2.5 text-right font-semibold">Odometer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {list.map((v) => (
                <tr
                  key={v.id}
                  onClick={() => onSelect(v.id)}
                  className={cn("cursor-pointer transition-colors hover:bg-surface", v.id === selected.id && "bg-brand-50/70")}
                >
                  <td className="px-3 py-2.5">
                    <button type="button" onClick={() => onSelect(v.id)} className="text-left">
                      <span className="block font-semibold text-heading">{v.name}</span>
                      <span className="block font-mono text-[11px] text-body">{v.reg}</span>
                    </button>
                  </td>
                  <td className="px-3 py-2.5">{v.type}</td>
                  <td className="px-3 py-2.5"><StatusBadge status={v.status} /></td>
                  <td className="px-3 py-2.5">{v.driver}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{v.odometer.toLocaleString("en-IN")} km</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <VehicleDetail v={selected} onTrack={onTrack} />
      </div>
    </div>
  );
}

function DriversPanel() {
  const [sel, setSel] = useState(drivers[0].id);
  const d = drivers.find((x) => x.id === sel)!;
  const tone = (s: string) => (s === "On duty" ? "bg-teal-50 text-teal ring-teal/20" : s === "On leave" ? "bg-amber-50 text-amber-700 ring-amber-600/20" : "bg-slate-50 text-slate-600 ring-slate-300/50");
  return (
    <div>
      <PanelTitle title="Drivers" />
      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Kpi label="On duty" value="34" />
        <Kpi label="Off duty" value="9" />
        <Kpi label="On leave" value="3" />
        <Kpi label="Licences expiring (60 days)" value="2" tone="amber" />
      </div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_260px]">
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[560px] text-[13px]">
            <thead className="bg-surface text-left text-[11px] uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-3 py-2.5 font-semibold">Driver</th>
                <th className="px-3 py-2.5 font-semibold">Status</th>
                <th className="px-3 py-2.5 text-right font-semibold">Trips (week)</th>
                <th className="px-3 py-2.5 text-right font-semibold">On-time</th>
                <th className="px-3 py-2.5 font-semibold">Licence valid till</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {drivers.map((x) => (
                <tr key={x.id} onClick={() => setSel(x.id)} className={cn("cursor-pointer hover:bg-surface", sel === x.id && "bg-brand-50/70")}>
                  <td className="px-3 py-2.5">
                    <button type="button" onClick={() => setSel(x.id)} className="flex items-center gap-2 text-left">
                      <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full bg-navy text-[10px] font-bold text-white">
                        {x.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                      </span>
                      <span>
                        <span className="block font-semibold text-heading">{x.name}</span>
                        <span className="block font-mono text-[11px] text-body">{x.vehicle}</span>
                      </span>
                    </button>
                  </td>
                  <td className="px-3 py-2.5"><span className={cn("rounded-md px-1.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset", tone(x.status))}>{x.status}</span></td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{x.trips}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{x.onTime}%</td>
                  <td className={cn("px-3 py-2.5", x.licence === "Nov 2026" && "font-semibold text-rose")}>{x.licence}{x.licence === "Nov 2026" && " · expired"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rounded-xl border border-line p-4">
          <p className="font-semibold text-heading">{d.name}</p>
          <p className="font-mono text-[12px] text-body">Assigned: {d.vehicle}</p>
          <dl className="mt-4 space-y-2.5 text-[12px]">
            <div className="flex justify-between"><dt className="text-slate-400">Trips this week</dt><dd className="font-semibold text-heading">{d.trips}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-400">On-time arrivals</dt><dd className="font-semibold text-heading">{d.onTime}%</dd></div>
            <div className="flex justify-between"><dt className="text-slate-400">Overspeed alerts (7 days)</dt><dd className={cn("font-semibold", d.alerts ? "text-amber-700" : "text-heading")}>{d.alerts}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-400">Licence valid till</dt><dd className="font-semibold text-heading">{d.licence}</dd></div>
          </dl>
          <div className="mt-4 h-1.5 rounded-full bg-surface" aria-hidden>
            <div className="h-full rounded-full bg-teal" style={{ width: `${d.onTime}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function TripsPanel() {
  const filters = ["All", "In progress", "Scheduled", "Delayed", "Completed"] as const;
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const list = trips.filter((t) => f === "All" || t.status === f);
  const tone: Record<string, string> = {
    "In progress": "bg-brand-50 text-brand-600 ring-brand/20",
    Scheduled: "bg-slate-50 text-slate-600 ring-slate-300/60",
    Delayed: "bg-rose-50 text-rose ring-rose/20",
    Completed: "bg-teal-50 text-teal ring-teal/20",
  };
  return (
    <div>
      <PanelTitle title="Today’s trips">
        <div role="group" aria-label="Filter trips" className="flex flex-wrap gap-1.5">
          {filters.map((x) => (
            <button
              key={x}
              type="button"
              aria-pressed={f === x}
              onClick={() => setF(x)}
              className={cn("rounded-full border px-2.5 py-1 text-[11px] font-semibold", f === x ? "border-navy bg-navy text-white" : "border-line text-heading hover:bg-surface")}
            >
              {x}
            </button>
          ))}
        </div>
      </PanelTitle>
      <ul className="grid gap-3 md:grid-cols-2">
        {list.map((t) => (
          <li key={t.id} className="rounded-xl border border-line p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-slate-400">{t.id}</p>
                <p className="truncate text-[14px] font-semibold text-heading">{t.route}</p>
              </div>
              <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset", tone[t.status])}>{t.status}</span>
            </div>
            <p className="mt-1 text-[12px] text-body">{t.vehicle} · {t.driver}</p>
            <div className="mt-3 h-1.5 rounded-full bg-surface" role="progressbar" aria-valuenow={t.progress} aria-valuemin={0} aria-valuemax={100} aria-label={`${t.id} progress`}>
              <div className={cn("h-full rounded-full", t.status === "Delayed" ? "bg-rose" : t.status === "Completed" ? "bg-teal" : "bg-brand")} style={{ width: `${t.progress}%` }} />
            </div>
            <div className="mt-2 flex justify-between text-[11px] text-body">
              <span>Start {t.start}</span>
              <span>{t.status === "Completed" ? "Arrived" : "ETA"} {t.eta}</span>
            </div>
          </li>
        ))}
        {list.length === 0 && <li className="rounded-xl border border-dashed border-line p-8 text-center text-[13px] text-slate-400 md:col-span-2">No trips with this status today.</li>}
      </ul>
    </div>
  );
}

const tooltipStyle = { borderRadius: 10, border: "1px solid #E5E1D6", fontSize: 12, boxShadow: "0 8px 24px -12px rgb(11 31 58 / .25)" };

function FuelPanel() {
  const total = expenseSplit.reduce((a, b) => a + b.value, 0);
  const [showTable, setShowTable] = useState(false);
  return (
    <div>
      <PanelTitle title="Fuel & Expenses · this week" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Kpi label="Fuel spend" value={inr(259200)} sub="48 vehicles" />
        <Kpi label="Other trip expenses" value={inr(87400)} sub="Tolls, repairs, allowances" />
        <Kpi label="Avg. truck mileage" value="4.6 km/l" sub="Logged fill-ups" />
        <Kpi label="Entries to review" value="2" tone="amber" sub="Flagged automatically" />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="rounded-xl border border-line p-4">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold text-heading">Daily spend (₹)</p>
            <button type="button" onClick={() => setShowTable((s) => !s)} className="text-[12px] font-semibold text-brand hover:underline">
              {showTable ? "Show chart" : "View as table"}
            </button>
          </div>
          {showTable ? (
            <table className="mt-3 w-full text-[12px]">
              <thead className="text-left text-slate-400"><tr><th className="py-1 font-medium">Day</th><th className="py-1 text-right font-medium">Fuel</th><th className="py-1 text-right font-medium">Other</th></tr></thead>
              <tbody className="divide-y divide-line">
                {fuelWeek.map((r) => <tr key={r.day}><td className="py-1.5">{r.day}</td><td className="py-1.5 text-right tabular-nums">{inr(r.fuel)}</td><td className="py-1.5 text-right tabular-nums">{inr(r.other)}</td></tr>)}
              </tbody>
            </table>
          ) : (
            <div className="mt-3 h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={fuelWeek} margin={{ top: 4, right: 4, left: -8, bottom: 0 }} barCategoryGap="28%">
                  <CartesianGrid vertical={false} stroke={C.grid} />
                  <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: C.axis, fontSize: 11 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: C.axis, fontSize: 11 }} tickFormatter={(v) => `${Math.round(v / 1000)}k`} width={40} />
                  <Tooltip cursor={{ fill: "#F6F4EE" }} contentStyle={tooltipStyle} formatter={(v) => inr(Number(v))} />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: "#475569" }} />
                  <Bar dataKey="fuel" name="Fuel" stackId="a" fill={C.blue} stroke="#fff" strokeWidth={2} />
                  <Bar dataKey="other" name="Other expenses" stackId="a" fill={C.teal} stroke="#fff" strokeWidth={2} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
        <div className="space-y-4">
          <div className="rounded-xl border border-line p-4">
            <p className="text-[13px] font-semibold text-heading">Where the money went</p>
            <ul className="mt-3 space-y-2.5">
              {expenseSplit.map((e) => (
                <li key={e.name}>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-heading">{e.name}</span>
                    <span className="tabular-nums text-body">{inr(e.value)} · {Math.round((e.value / total) * 100)}%</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-surface">
                    <div className="h-full rounded-full bg-navy/80" style={{ width: `${(e.value / expenseSplit[0].value) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <p className="flex items-center gap-1.5 text-[13px] font-semibold text-amber-800"><AlertTriangle aria-hidden className="h-4 w-4" /> Fuel entries to review</p>
            <ul className="mt-2 space-y-2 text-[12px]">
              {fuelFlags.map((f) => (
                <li key={f.reg} className="text-amber-900">
                  <span className="font-mono font-semibold">{f.reg}</span> — {f.note}
                  <span className="block text-amber-700/80">{f.when}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function MaintenancePanel() {
  const lvl: Record<string, string> = {
    now: "bg-rose-50 text-rose ring-rose/20",
    soon: "bg-amber-50 text-amber-700 ring-amber-600/20",
    ok: "bg-slate-50 text-slate-600 ring-slate-300/60",
  };
  return (
    <div>
      <PanelTitle title="Maintenance & documents" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Kpi label="In workshop" value={`${fleetStats.maintenance}`} tone="rose" />
        <Kpi label="Services due (14 days)" value="5" tone="amber" />
        <Kpi label="Documents expiring (30 days)" value="3" tone="amber" />
        <Kpi label="Up to date" value="34" />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-line">
          <p className="flex items-center gap-1.5 border-b border-line px-4 py-3 text-[13px] font-semibold text-heading"><Wrench aria-hidden className="h-4 w-4 text-slate-400" /> Service schedule</p>
          <ul className="divide-y divide-line">
            {maintenance.map((m) => (
              <li key={m.reg + m.item} className="flex items-center justify-between gap-3 px-4 py-3 text-[13px]">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-heading">{m.item}</p>
                  <p className="font-mono text-[11px] text-body">{m.reg}</p>
                </div>
                <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset", lvl[m.level])}>{m.due}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-line">
          <p className="flex items-center gap-1.5 border-b border-line px-4 py-3 text-[13px] font-semibold text-heading"><FileWarning aria-hidden className="h-4 w-4 text-slate-400" /> Document expiry</p>
          <ul className="divide-y divide-line">
            {documents.map((d) => (
              <li key={d.reg + d.doc} className="flex items-center justify-between gap-3 px-4 py-3 text-[13px]">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-heading">{d.doc}</p>
                  <p className="font-mono text-[11px] text-body">{d.reg} · expires {d.expires}</p>
                </div>
                <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset", d.days <= 14 ? lvl.now : d.days <= 30 ? lvl.soon : lvl.ok)}>
                  {d.days} days
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ReportsPanel() {
  const reports = [
    { id: "util", label: "Fleet utilization", desc: "Share of vehicles on trips, last 30 days" },
    { id: "drivers", label: "Driver performance", desc: "Composite score from punctuality and alerts" },
    { id: "profit", label: "Vehicle-wise profitability", desc: "Revenue vs. cost, this month" },
  ] as const;
  const [r, setR] = useState<(typeof reports)[number]["id"]>("util");
  const [note, setNote] = useState("");
  return (
    <div>
      <PanelTitle title="Reports">
        <button
          type="button"
          onClick={() => setNote("Export isn’t available in this preview.")}
          className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-[12px] font-semibold text-heading hover:bg-surface"
        >
          <Download aria-hidden className="h-3.5 w-3.5" /> Export
        </button>
      </PanelTitle>
      <p className="-mt-2 mb-3 min-h-4 text-[12px] text-amber-700" aria-live="polite">{note}</p>
      <div className="grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
        <div role="radiogroup" aria-label="Choose a report" className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1 lg:content-start">
          {reports.map((x) => (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={r === x.id}
              onClick={() => setR(x.id)}
              className={cn("rounded-xl border p-3 text-left transition-colors", r === x.id ? "border-brand bg-brand-50" : "border-line hover:bg-surface")}
            >
              <p className="text-[13px] font-semibold text-heading">{x.label}</p>
              <p className="mt-0.5 text-[11px] text-body">{x.desc}</p>
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-line p-4">
          <p className="text-[13px] font-semibold text-heading">{reports.find((x) => x.id === r)!.label}</p>
          <div className="mt-3 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              {r === "util" ? (
                <LineChart data={utilization30} margin={{ top: 6, right: 8, left: -12, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke={C.grid} />
                  <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: C.axis, fontSize: 11 }} interval={4} />
                  <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fill: C.axis, fontSize: 11 }} tickFormatter={(v) => `${v}%`} width={44} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${v}%`} labelFormatter={(l) => `Day ${l}`} />
                  <Legend iconType="plainline" wrapperStyle={{ fontSize: 12, color: "#475569" }} />
                  <Line type="monotone" dataKey="utilization" name="Fleet utilization" stroke={C.blue} strokeWidth={2} dot={false} activeDot={{ r: 4, stroke: "#fff", strokeWidth: 2 }} />
                  <Line type="monotone" dataKey="onTime" name="On-time trips" stroke={C.teal} strokeWidth={2} dot={false} activeDot={{ r: 4, stroke: "#fff", strokeWidth: 2 }} />
                </LineChart>
              ) : r === "drivers" ? (
                <BarChart data={driverScores} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 0 }}>
                  <CartesianGrid horizontal={false} stroke={C.grid} />
                  <XAxis type="number" domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fill: C.axis, fontSize: 11 }} />
                  <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#475569", fontSize: 12 }} width={76} />
                  <Tooltip cursor={{ fill: "#F6F4EE" }} contentStyle={tooltipStyle} />
                  <Bar dataKey="score" name="Score" fill={C.blue} radius={[0, 4, 4, 0]} barSize={18} />
                </BarChart>
              ) : (
                <BarChart data={vehicleExpenses} margin={{ top: 4, right: 4, left: 0, bottom: 0 }} barGap={2}>
                  <CartesianGrid vertical={false} stroke={C.grid} />
                  <XAxis dataKey="reg" tickLine={false} axisLine={false} tick={{ fill: C.axis, fontSize: 10 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: C.axis, fontSize: 11 }} tickFormatter={(v) => `${Math.round(v / 1000)}k`} width={40} />
                  <Tooltip cursor={{ fill: "#F6F4EE" }} contentStyle={tooltipStyle} formatter={(v) => inr(Number(v))} />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: "#475569" }} />
                  <Bar dataKey="revenue" name="Revenue" fill={C.blue} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="cost" name="Cost" fill={C.violet} radius={[4, 4, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
