import { BellOff, CalendarCheck, Clock4, Fuel, Gauge, MessagesSquare, PieChart, Users, X, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const outcomes = [
  { icon: Users, title: "Reduce manual coordination", text: "Trips, drivers and vehicles are assigned in one place instead of over calls." },
  { icon: Fuel, title: "Identify unnecessary fuel expenses", text: "Spot fill-ups that don’t match distance or route patterns." },
  { icon: Gauge, title: "Improve vehicle utilization", text: "See which vehicles sit idle and which are stretched." },
  { icon: BellOff, title: "Reduce repetitive customer calls", text: "Automatic updates answer “where is it?” before it’s asked." },
  { icon: Clock4, title: "Monitor delayed trips", text: "Late and off-route trips surface while there’s still time to act." },
  { icon: CalendarCheck, title: "Keep maintenance organized", text: "Services and document renewals arrive as reminders, not surprises." },
  { icon: PieChart, title: "Understand vehicle-wise profitability", text: "Revenue and cost side by side for every vehicle." },
  { icon: MessagesSquare, title: "Improve communication with customers", text: "Parents, travellers and customers stay informed in real time." },
];

const before = ["Multiple Excel sheets", "Repeated phone calls", "Manual trip assignment", "Scattered expense records", "Limited fleet visibility"];
const after = ["Centralized dashboard", "Automated updates", "Digital trip assignment", "Organized expense records", "Real-time fleet visibility"];

export function Benefits() {
  return (
    <section id="benefits" aria-labelledby="benefits-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          id="benefits-title"
          eyebrow="Business benefits"
          title="Spend Less Time Coordinating Your Fleet"
          subtitle="Practical, everyday improvements — the kind your team notices in the first weeks."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">Before PulseFleet</p>
              <ul className="mt-5 space-y-3">
                {before.map((b) => (
                  <li key={b} className="flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-[15px] text-body ring-1 ring-line">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500"><X aria-hidden className="h-3.5 w-3.5" /></span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-brand/20 bg-[linear-gradient(180deg,#EFF4FF,#FFFFFF)] p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand">With PulseFleet</p>
              <ul className="mt-5 space-y-3">
                {after.map((a) => (
                  <li key={a} className="flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-[15px] font-medium text-heading shadow-card ring-1 ring-brand/15">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal text-white"><Check aria-hidden className="h-3.5 w-3.5" strokeWidth={3} /></span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((o, i) => (
            <Reveal key={o.title} delay={(i % 4) * 0.05}>
              <li>
                <o.icon aria-hidden className="h-6 w-6 text-brand" />
                <h3 className="mt-3 text-[15px] font-semibold">{o.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed">{o.text}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
