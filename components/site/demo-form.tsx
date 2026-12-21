"use client";

import { useEffect, useId, useState } from "react";
import { AlertCircle, CalendarCheck2, CheckCircle2, Info, Loader2, MonitorPlay, Route, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { businessTypes, getIndustry } from "@/lib/data/industries";
import { fleetSizes, siteConfig } from "@/lib/site";
import { DEMO_EVENT, type DemoPrefill } from "@/lib/demo-request";
import { cn } from "@/lib/utils";

type Values = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  businessType: string;
  vehicles: string;
  city: string;
  message: string;
  website: string; // honeypot
};
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { fullName: "", company: "", email: "", phone: "", businessType: "", vehicles: "", city: "", message: "", website: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.fullName.trim().length < 2) e.fullName = "Please enter your full name.";
  if (v.company.trim().length < 2) e.company = "Please enter your company or organisation name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  const digits = v.phone.replace(/\D/g, "");
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = "Enter a 10-digit Indian mobile number.";
  if (!v.businessType) e.businessType = "Please choose your business type.";
  if (!v.vehicles) e.vehicles = "Please choose your fleet size.";
  if (v.city.trim().length < 2) e.city = "Please enter your city.";
  if (v.message.length > 1000) e.message = "Please keep the message under 1,000 characters.";
  return e;
}

type Status = "idle" | "submitting" | "success" | "error" | "preview";

export function DemoForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const previewMode = !siteConfig.demoEndpoint;

  // Preselect from ?industry= / ?fleet= and from in-page CTAs
  useEffect(() => {
    const apply = (p: DemoPrefill) => {
      setValues((prev) => ({
        ...prev,
        businessType: p.industry ? getIndustry(p.industry)?.formValue ?? prev.businessType : prev.businessType,
        vehicles: p.fleetSize && fleetSizes.some((f) => f.id === p.fleetSize) ? p.fleetSize : prev.vehicles,
      }));
    };
    const params = new URLSearchParams(window.location.search);
    apply({ industry: params.get("industry") ?? undefined, fleetSize: params.get("fleet") ?? undefined });
    const onPrefill = (e: Event) => apply((e as CustomEvent<DemoPrefill>).detail);
    window.addEventListener(DEMO_EVENT, onPrefill);
    return () => window.removeEventListener(DEMO_EVENT, onPrefill);
  }, []);

  const set = (k: keyof Values) => (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    let val = ev.target.value;
    if (k === "phone") val = val.replace(/[^\d\s]/g, "").slice(0, 12);
    const next = { ...values, [k]: val };
    setValues(next);
    if (touched[k]) setErrors(validate(next));
    if (status === "error" || status === "preview") setStatus("idle");
  };
  const blur = (k: keyof Values) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(values));
  };

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = validate(values);
    setErrors(e);
    setTouched(Object.fromEntries(Object.keys(empty).map((k) => [k, true])));
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(first)?.focus();
      return;
    }
    if (values.website) return; // bot

    if (previewMode) {
      setStatus("preview");
      return;
    }

    setStatus("submitting");
    setServerError("");
    try {
      const res = await fetch(siteConfig.demoEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: undefined,
          phone: `+91${values.phone.replace(/\D/g, "")}`,
          vehicles: fleetSizes.find((f) => f.id === values.vehicles)?.label,
          source: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setStatus("success");
      setValues(empty);
      setTouched({});
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <section id="book-demo" aria-labelledby="demo-title" className="py-20 md:py-28">
      <div className="container-page">
        <div className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-float lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative bg-navy p-8 text-slate-300 sm:p-10">
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:20px_20px]" />
            <div className="relative">
              <p className="eyebrow !text-[#7AA7FF]">Book a demo</p>
              <h2 id="demo-title" className="mt-3 text-3xl font-semibold leading-tight text-white md:text-[36px]">Let’s Find the Right Solution for Your Fleet</h2>
              <p className="mt-4 text-[15px] leading-relaxed">
                Tell us about your business and discover how PulseFleet can simplify your daily transportation operations.
              </p>
              <ul className="mt-8 space-y-5">
                {[
                  { icon: MonitorPlay, t: "A walkthrough tailored to your industry", d: "We focus on the modules that matter to you." },
                  { icon: Route, t: "Your routes and vehicles, discussed", d: "Bring your current process — we’ll map it to PulseFleet." },
                  { icon: CalendarCheck2, t: "A clear next step", d: "Pricing and setup options based on your fleet." },
                ].map((x) => (
                  <li key={x.t} className="flex gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-white">
                      <x.icon aria-hidden className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <p className="text-[15px] font-semibold text-white">{x.t}</p>
                      <p className="text-sm">{x.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <form noValidate onSubmit={onSubmit} className="p-6 sm:p-10" aria-describedby={previewMode ? "preview-note" : undefined}>
            {previewMode && (
              <div id="preview-note" className="mb-6 flex gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[13px] text-amber-900">
                <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  <span className="font-semibold">Preview mode.</span> This form validates your details but isn’t connected to a backend yet, so nothing will be sent.
                </p>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="fullName" label="Full Name" error={touched.fullName ? errors.fullName : undefined}>
                {(p) => <input {...p} value={values.fullName} onChange={set("fullName")} onBlur={blur("fullName")} autoComplete="name" />}
              </Field>
              <Field id="company" label="Company / Organization Name" error={touched.company ? errors.company : undefined}>
                {(p) => <input {...p} value={values.company} onChange={set("company")} onBlur={blur("company")} autoComplete="organization" />}
              </Field>
              <Field id="email" label="Work Email" error={touched.email ? errors.email : undefined}>
                {(p) => <input {...p} type="email" value={values.email} onChange={set("email")} onBlur={blur("email")} autoComplete="email" inputMode="email" />}
              </Field>
              <Field id="phone" label="Phone Number" error={touched.phone ? errors.phone : undefined}>
                {(p) => (
                  <div className="flex">
                    <span className="inline-flex items-center rounded-l-lg border border-r-0 border-line bg-surface px-3 text-sm font-medium text-heading" aria-hidden>
                      +91
                    </span>
                    <input
                      {...p}
                      type="tel"
                      value={values.phone}
                      onChange={set("phone")}
                      onBlur={blur("phone")}
                      autoComplete="tel-national"
                      inputMode="numeric"
                      placeholder="98XXX XXXXX"
                      aria-label="Phone number, India +91"
                      className={cn(p.className, "rounded-l-none")}
                    />
                  </div>
                )}
              </Field>
              <Field id="businessType" label="Business Type" error={touched.businessType ? errors.businessType : undefined}>
                {(p) => (
                  <select {...p} value={values.businessType} onChange={set("businessType")} onBlur={blur("businessType")}>
                    <option value="" disabled>Select business type</option>
                    {businessTypes.map((b) => <option key={b}>{b}</option>)}
                  </select>
                )}
              </Field>
              <Field id="vehicles" label="Number of Vehicles" error={touched.vehicles ? errors.vehicles : undefined}>
                {(p) => (
                  <select {...p} value={values.vehicles} onChange={set("vehicles")} onBlur={blur("vehicles")}>
                    <option value="" disabled>Select fleet size</option>
                    {fleetSizes.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
                  </select>
                )}
              </Field>
              <Field id="city" label="City" error={touched.city ? errors.city : undefined} className="sm:col-span-2">
                {(p) => <input {...p} value={values.city} onChange={set("city")} onBlur={blur("city")} autoComplete="address-level2" placeholder="e.g. Siliguri" />}
              </Field>
              <Field id="message" label="Message" optional error={touched.message ? errors.message : undefined} className="sm:col-span-2">
                {(p) => (
                  <textarea
                    {...p}
                    rows={4}
                    value={values.message}
                    onChange={set("message")}
                    onBlur={blur("message")}
                    placeholder="Tell us about your fleet, routes or what you’d like to see."
                    className={cn(p.className, "h-auto py-2.5")}
                  />
                )}
              </Field>
              {/* honeypot */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>Website<input tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} /></label>
              </div>
            </div>

            <div aria-live="polite" className="mt-6 empty:hidden">
              {status === "preview" && (
                <StatusBox tone="amber" icon={Info} title="Your details look good — but nothing was sent.">
                  This form is in preview mode. Connect a backend by setting <code className="rounded bg-white/70 px-1">NEXT_PUBLIC_DEMO_ENDPOINT</code> to start receiving requests.
                </StatusBox>
              )}
              {status === "error" && (
                <StatusBox tone="rose" icon={AlertCircle} title="We couldn’t send your request.">
                  {serverError} Please check your connection and try again.
                </StatusBox>
              )}
              {status === "success" && (
                <StatusBox tone="teal" icon={CheckCircle2} title="Request received.">
                  Thank you — our team will reach out to schedule your demo.
                </StatusBox>
              )}
            </div>

            <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto" disabled={status === "submitting"}>
              {status === "submitting" ? (
                <>
                  <Loader2 aria-hidden className="h-4 w-4 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Request a Free Demo <Send aria-hidden className="h-4 w-4" />
                </>
              )}
            </Button>
            <p className="mt-4 text-[13px] text-slate-500">We’ll only use these details to respond to your demo request.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "h-11 w-full rounded-lg border border-line bg-white px-3 text-[15px] text-heading placeholder:text-slate-400 transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 aria-[invalid=true]:border-rose aria-[invalid=true]:focus:ring-rose/10";

function Field({
  id,
  label,
  error,
  optional,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: (p: { id: string; name: string; className: string; "aria-invalid": boolean; "aria-describedby"?: string; required?: boolean }) => React.ReactNode;
}) {
  const errId = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-heading">
        {label} {optional ? <span className="font-normal text-slate-400">(Optional)</span> : <span aria-hidden className="text-rose">*</span>}
      </label>
      {children({ id, name: id, className: inputClass, "aria-invalid": !!error, "aria-describedby": error ? errId : undefined, required: !optional })}
      {error && (
        <p id={errId} className="mt-1.5 flex items-center gap-1 text-[13px] text-rose">
          <AlertCircle aria-hidden className="h-3.5 w-3.5" /> {error}
        </p>
      )}
    </div>
  );
}

function StatusBox({ tone, icon: Icon, title, children }: { tone: "amber" | "rose" | "teal"; icon: typeof Info; title: string; children: React.ReactNode }) {
  const tones = {
    amber: "border-amber-200 bg-amber-50 text-amber-900",
    rose: "border-rose/30 bg-rose-50 text-rose-900",
    teal: "border-teal/30 bg-teal-50 text-teal-900",
  };
  return (
    <div role="status" className={cn("flex gap-3 rounded-lg border px-4 py-3 text-sm", tones[tone])}>
      <Icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0" />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-0.5">{children}</p>
      </div>
    </div>
  );
}
