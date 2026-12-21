import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms & Conditions", robots: { index: false } };

export default function Page() {
  return (
    <section className="container-page max-w-3xl py-20">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Terms & Conditions</h1>
      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-[15px] text-amber-900">
        PulseFleet is an early-stage product. Our Terms & Conditions will be published here before launch.
        It should be drafted and reviewed by a qualified legal professional.
      </div>
      <Link href="/" className="mt-8 inline-block font-semibold text-brand hover:underline">← Back to home</Link>
    </section>
  );
}
