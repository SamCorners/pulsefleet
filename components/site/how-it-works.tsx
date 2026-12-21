import { Building2, CarFront, Radio, MonitorPlay } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { industries } from "@/lib/data/industries";

const steps = [
  { title: "Choose your business type", text: "Pick the industry setup that fits you, so modules and terms match how you work.", icon: Building2 },
  { title: "Add your vehicles and drivers", text: "Enter vehicles, documents and drivers — or import them from a spreadsheet.", icon: CarFront },
  { title: "Connect GPS devices or configure mobile tracking", text: "Link supported GPS devices, use the driver app, or combine both.", icon: Radio },
  { title: "Assign trips and monitor your fleet", text: "Create trips, follow them live and let customers receive updates automatically.", icon: MonitorPlay },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="bg-navy py-20 text-slate-300 md:py-28">
      <div className="container-page">
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          eyebrowClassName="!text-[#8DB4FF]"
          title={<span className="text-white">Get Started in Four Simple Steps</span>}
          subtitle={<span className="text-slate-300">From sign-up to your first tracked trip, with our team helping you set up.</span>}
        />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span aria-hidden className="absolute left-[10%] right-[10%] top-[27px] hidden h-px bg-gradient-to-r from-brand/0 via-brand/60 to-brand/0 lg:block" />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <li className="relative">
                <div className="flex items-center gap-3 lg:flex-col lg:items-start">
                  <span className="relative grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-navy-700 text-white shadow-[0_0_0_6px_#0B1F3A]">
                    <s.icon aria-hidden className="h-6 w-6 text-[#7AA7FF]" />
                    <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-brand text-[11px] font-bold text-white">{i + 1}</span>
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{s.text}</p>
                <StepVisual i={i} />
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Tiny illustrative UI fragment under each step. */
function StepVisual({ i }: { i: number }) {
  const card = "mt-5 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-[11px]";
  if (i === 0)
    return (
      <div className={card} aria-hidden>
        <div className="flex flex-wrap gap-1.5">
          {industries.map((ind, k) => (
            <span key={ind.id} className={k === 0 ? "rounded-md bg-brand px-2 py-1 font-semibold text-white" : "rounded-md bg-white/5 px-2 py-1 text-slate-300"}>
              {ind.shortName}
            </span>
          ))}
        </div>
      </div>
    );
  if (i === 1)
    return (
      <div className={`${card} space-y-1.5`} aria-hidden>
        {["WB 02 AK 4821 · Bus", "WB 02 AK 4790 · Bus", "WB 02 AJ 9054 · Bus"].map((r) => (
          <div key={r} className="flex items-center justify-between rounded-md bg-white/5 px-2 py-1 font-mono text-slate-200">
            {r} <span className="font-sans text-[10px] text-teal-300">Added</span>
          </div>
        ))}
      </div>
    );
  if (i === 2)
    return (
      <div className={`${card} grid grid-cols-2 gap-1.5`} aria-hidden>
        <span className="rounded-md bg-white/5 px-2 py-1.5 text-slate-200">GPS device<span className="block text-[10px] text-slate-400">12 linked</span></span>
        <span className="rounded-md bg-white/5 px-2 py-1.5 text-slate-200">Driver app<span className="block text-[10px] text-slate-400">6 phones</span></span>
      </div>
    );
  return (
    <div className={card} aria-hidden>
      <div className="flex items-center justify-between text-slate-200">
        <span>Morning Route 4</span>
        <span className="rounded bg-teal/20 px-1.5 py-0.5 text-[10px] font-semibold text-teal-300">Live</span>
      </div>
      <div className="mt-2 h-1 rounded-full bg-white/10"><div className="h-full w-3/5 rounded-full bg-brand" /></div>
    </div>
  );
}
