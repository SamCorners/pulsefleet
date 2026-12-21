import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, CircleAlert, Smile } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { PreviewLabel } from "@/components/ui/badge";
import { VehicleScene } from "@/components/visuals/vehicle-scene";
import { IndustryWorkflow } from "@/components/industries/workflow";
import { industries, getIndustryBySlug } from "@/lib/data/industries";
import { demoHref } from "@/lib/demo-href";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const ind = getIndustryBySlug((await params).slug);
  if (!ind) return {};
  return {
    title: `${ind.name} Software`,
    description: `${ind.headline} ${ind.description}`,
    alternates: { canonical: `/solutions/${ind.slug}` },
  };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const ind = getIndustryBySlug((await params).slug);
  if (!ind) notFound();
  const others = industries.filter((i) => i.id !== ind.id);

  return (
    <>
      <section className="bg-surface">
        <div className="container-page grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <Link href="/#solutions" className="inline-flex items-center gap-1.5 text-sm font-medium text-body hover:text-brand">
              <ArrowLeft aria-hidden className="h-4 w-4" /> All industries
            </Link>
            <p className="mt-6 inline-flex items-center gap-2 eyebrow">
              <ind.icon aria-hidden className="h-4 w-4" /> {ind.name}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">{ind.headline}</h1>
            <p className="mt-5 text-lg leading-relaxed">{ind.description}</p>
            <p className="mt-3 text-sm text-slate-500">Built for: {ind.audience}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={demoHref({ industry: ind.id })} size="lg">
                Book a {ind.shortName} Demo <ArrowRight aria-hidden className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/#product" size="lg" variant="secondary">Take the product tour</ButtonLink>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-float">
            <div className="aspect-[16/9]">
              <VehicleScene kind={ind.vehicle} title={`Illustration: ${ind.name.toLowerCase()} vehicle`} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <div className="flex gap-4 rounded-2xl border border-line p-6">
            <CircleAlert aria-hidden className="h-6 w-6 shrink-0 text-amber" />
            <div>
              <h2 className="text-lg font-semibold">The problem today</h2>
              <p className="mt-2 leading-relaxed">{ind.problem}</p>
            </div>
          </div>
          <div className="flex gap-4 rounded-2xl border border-teal/25 bg-teal-50/50 p-6">
            <Smile aria-hidden className="h-6 w-6 shrink-0 text-teal" />
            <div>
              <h2 className="text-lg font-semibold">What {ind.endUser.who.toLowerCase()} experience</h2>
              <p className="mt-2 leading-relaxed">{ind.endUser.text}</p>
            </div>
          </div>
        </div>

        <div className="container-page mt-16">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">What you can do with PulseFleet</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ind.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 rounded-xl border border-line p-4 text-[15px] font-medium text-heading">
                  <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={2.5} /> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <div className="container-page">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-3xl font-semibold tracking-tight">How it works, step by step</h2>
            <PreviewLabel text="Product preview · sample data" />
          </div>
          <div className="mt-8">
            <IndustryWorkflow industryId={ind.id} />
          </div>
        </div>
      </section>

      <section className="bg-navy py-16">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold text-white md:text-3xl">See PulseFleet for {ind.name.toLowerCase()}</h2>
            <p className="mt-2 text-slate-300">A short walkthrough focused on how your team works today.</p>
          </div>
          <ButtonLink href={demoHref({ industry: ind.id })} size="lg">Request a Free Demo</ButtonLink>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page">
          <h2 className="text-lg font-semibold">Other industries</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.id}>
                <Link href={`/solutions/${o.slug}`} className="flex items-center gap-3 rounded-xl border border-line p-4 transition-colors hover:border-brand/40">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand"><o.icon aria-hidden className="h-[18px] w-[18px]" /></span>
                  <span className="text-sm font-semibold text-heading">{o.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
