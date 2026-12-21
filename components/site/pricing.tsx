"use client";

import { useState } from "react";
import { ArrowRight, Bell, Boxes, Car, Cpu, Settings2, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { fleetSizes, type FleetSizeId } from "@/lib/site";
import { requestDemo } from "@/lib/demo-request";
import { cn } from "@/lib/utils";

const factors = [
  { icon: Car, label: "Number of vehicles" },
  { icon: Boxes, label: "Selected business modules" },
  { icon: Cpu, label: "GPS integration requirements" },
  { icon: Bell, label: "Notification usage" },
  { icon: Settings2, label: "Customization requirements" },
];

const guidance: Record<FleetSizeId, { title: string; points: string[] }> = {
  "1-10": {
    title: "Getting organised",
    points: ["Core tracking and trip management", "Driver app or a few GPS devices", "Quick setup with our team"],
  },
  "11-50": {
    title: "Growing operations",
    points: ["Fuel, expense and maintenance modules", "Customer or parent notifications", "Branch-level reports"],
  },
  "51-100": {
    title: "Multi-team fleets",
    points: ["Role-based access for supervisors", "Hybrid device and app tracking", "Vendor and billing workflows"],
  },
  "100+": {
    title: "Large and multi-branch fleets",
    points: ["Multi-branch setup and permissions", "Custom reports and integrations", "Dedicated onboarding plan"],
  },
};

export function Pricing() {
  const [size, setSize] = useState<FleetSizeId>("11-50");
  const g = guidance[size];

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading id="pricing-title" eyebrow="Pricing" title="Pricing That Fits Your Fleet" subtitle="No one-size-fits-all plans. You pay for the vehicles and modules you actually use." />

        <div className="mx-auto mt-14 grid max-w-5xl overflow-hidden rounded-2xl border border-line lg:grid-cols-[1fr_1.15fr]">
          <div className="bg-surface p-6 sm:p-8">
            <h3 className="text-lg font-semibold">What your price depends on</h3>
            <ul className="mt-5 space-y-3">
              {factors.map((f) => (
                <li key={f.label} className="flex items-center gap-3 text-[15px] text-heading">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-brand ring-1 ring-line">
                    <f.icon aria-hidden className="h-4 w-4" />
                  </span>
                  {f.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-6 sm:p-8">
            <fieldset>
              <legend className="text-lg font-semibold text-heading">How many vehicles do you manage?</legend>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {fleetSizes.map((s) => (
                  <label
                    key={s.id}
                    className={cn(
                      "flex cursor-pointer items-center justify-center rounded-lg border px-3 py-3 text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand",
                      size === s.id ? "border-brand bg-brand-50 text-brand" : "border-line text-heading hover:bg-surface",
                    )}
                  >
                    <input type="radio" name="fleet-size" value={s.id} checked={size === s.id} onChange={() => setSize(s.id)} className="sr-only" />
                    {s.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 rounded-xl border border-line p-5" aria-live="polite">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal">Typically suits</p>
              <p className="mt-1 text-base font-semibold text-heading">{g.title}</p>
              <ul className="mt-3 space-y-2">
                {g.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm">
                    <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={2.5} /> {p}
                  </li>
                ))}
              </ul>
            </div>

            <Button size="lg" className="mt-6 w-full" onClick={() => requestDemo({ fleetSize: size })}>
              Get a Customized Quote <ArrowRight aria-hidden className="h-4 w-4" />
            </Button>
            <p className="mt-3 text-center text-[13px] text-slate-500">We’ll share pricing after understanding your requirements.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
