import { Info, Layers, Smartphone, Cpu, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const options = [
  {
    icon: Cpu,
    title: "GPS Device Integration",
    text: "Connect supported vehicle-installed GPS devices.",
    good: ["Works without the driver’s phone", "Continuous tracking while the vehicle runs", "Suited to trucks, buses and owned fleets"],
  },
  {
    icon: Smartphone,
    title: "Driver Mobile Tracking",
    text: "Use the driver’s smartphone to share location during authorised trips.",
    good: ["No hardware to install", "Location shared only during trips", "Quick to roll out to vendor or attached vehicles"],
    featured: true,
  },
  {
    icon: Layers,
    title: "Hybrid Tracking",
    text: "Use both tracking methods based on operational requirements.",
    good: ["Devices for owned vehicles, app for others", "One map for the whole fleet", "Change the mix as you grow"],
  },
];

export function TrackingOptions() {
  return (
    <section id="tracking" aria-labelledby="tracking-title" className="bg-surface py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          id="tracking-title"
          eyebrow="GPS tracking options"
          title="Flexible Tracking for Your Fleet"
          subtitle="Start with the hardware you have — or none at all. These are the tracking options we’re planning to offer."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {options.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.06}>
              <article className={`flex h-full flex-col rounded-2xl border bg-white p-6 sm:p-7 ${o.featured ? "border-brand/30 shadow-[0_0_0_4px_rgb(18_112_74/0.06)]" : "border-line"}`}>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand">
                  <o.icon aria-hidden className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{o.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{o.text}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {o.good.map((g) => (
                    <li key={g} className="flex items-start gap-2 text-sm">
                      <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={2.5} />
                      {g}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mx-auto mt-8 flex max-w-3xl gap-3 rounded-xl border border-line bg-white p-4 text-sm">
          <Info aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
          <p>
            <span className="font-semibold text-heading">A note on accuracy. </span>
            Tracking accuracy depends on device capability, GPS availability and network connectivity. Device support varies by model, so we confirm compatibility for your specific devices before setup.
          </p>
        </div>
      </div>
    </section>
  );
}
