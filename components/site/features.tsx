import { AlertTriangle, BellRing, CalendarClock, Fuel, MapPin, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { featureGroups } from "@/lib/data/features";
import type { ReactNode } from "react";

/** Small product "screenshots" — one real-looking UI fragment per group (sample data). */
const snippets: Record<string, ReactNode> = {
  operations: (
    <Snippet icon={MapPin} tone="blue" title="TRP-24119 assigned" text="Truck 07 · Imran S. · Dankuni → Siliguri" />
  ),
  tracking: (
    <Snippet icon={AlertTriangle} tone="amber" title="Overspeed alert" text="WB 26 P 6625 · 72 km/h in a 50 km/h zone" />
  ),
  costs: <Snippet icon={Fuel} tone="blue" title="Fuel entry flagged" text="WB 11 D 2093 · 18% above route average" />,
  maintenance: <Snippet icon={CalendarClock} tone="amber" title="Insurance expires in 14 days" text="WB 02 AK 4821 · School Bus 12" />,
  communication: <Snippet icon={BellRing} tone="teal" title="Arrival alert sent" text="“Your bus is 5 minutes away” · 38 parents" />,
  analytics: <Snippet icon={TrendingUp} tone="teal" title="Utilization this week" text="Truck fleet busiest on Thu and Fri" />,
};

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="bg-surface py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          id="features-title"
          eyebrow="Core features"
          title="Everything You Need to Manage Your Fleet"
          subtitle="Six building blocks that work together, whichever industry you’re in."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {featureGroups.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 0.05} className="bg-white">
              <article className="flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-navy text-white">
                    <g.icon aria-hidden className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[17px] font-semibold">{g.title}</h3>
                    <p className="text-[13px] leading-snug">{g.summary}</p>
                  </div>
                </div>
                <ul className="mt-6 space-y-4">
                  {g.items.map((it) => (
                    <li key={it.label} className="flex gap-3">
                      <it.icon aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <div>
                        <p className="text-sm font-semibold text-heading">{it.label}</p>
                        <p className="text-[13px] leading-relaxed">{it.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">{snippets[g.id]}</div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-center text-[13px] text-slate-500">
          PulseFleet is an early-stage product. Features are proposed and may change as we work with our first customers.
        </p>
      </div>
    </section>
  );
}

function Snippet({ icon: Icon, tone, title, text }: { icon: typeof MapPin; tone: "blue" | "teal" | "amber"; title: string; text: string }) {
  const tones = {
    blue: "bg-brand-50 text-brand",
    teal: "bg-teal-50 text-teal",
    amber: "bg-amber-50 text-amber-700",
  };
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-surface/70 p-3" aria-label={`Example: ${title}. ${text}`} role="img">
      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${tones[tone]}`}>
        <Icon aria-hidden className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-[12px] font-semibold text-heading">{title}</p>
        <p className="truncate text-[11px] text-body">{text}</p>
      </div>
      <span className="ml-auto shrink-0 text-[10px] text-slate-400">now</span>
    </div>
  );
}
