import Link from "next/link";
import { Logo } from "./logo";
import { industries } from "@/lib/data/industries";
import { featureGroups } from "@/lib/data/features";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const { contact, social } = siteConfig;
  const hasContact = contact.email || contact.phone || contact.address;
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.1fr]">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed">
            Fleet management software for Indian businesses that run school buses, trucks and tourist vehicles.
          </p>
          <p className="mt-4 inline-flex rounded-full bg-surface px-3 py-1 text-[12px] font-medium text-heading ring-1 ring-line">Early-stage product · features in development</p>
        </div>

        <FooterCol title="Solutions" links={industries.map((i) => ({ label: i.name, href: `/solutions/${i.slug}` }))} />
        <FooterCol title="Product" links={[...featureGroups.map((g) => ({ label: g.title, href: "/#features" })), { label: "Product tour", href: "/#product" }]} />
        <FooterCol
          title="Company"
          links={[
            { label: "How it works", href: "/#how-it-works" },
            { label: "Pricing", href: "/#pricing" },
            { label: "FAQ", href: "/#faq" },
            { label: "Book a demo", href: "/#book-demo" },
          ]}
        />

        <div>
          <h2 className="text-sm font-semibold text-heading">Contact</h2>
          {hasContact ? (
            <ul className="mt-4 space-y-2.5 text-sm">
              {contact.email && <li><a className="hover:text-brand" href={`mailto:${contact.email}`}>{contact.email}</a></li>}
              {contact.phone && <li><a className="hover:text-brand" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></li>}
              {contact.address && <li>{contact.address}</li>}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-relaxed">
              The quickest way to reach us is the <Link href="/#book-demo" className="font-semibold text-brand hover:underline">demo request form</Link>.
            </p>
          )}
          <h2 className="mt-6 text-sm font-semibold text-heading">Follow</h2>
          {social.length ? (
            <ul className="mt-3 flex flex-wrap gap-3 text-sm">
              {social.map((s) => <li key={s.href}><a href={s.href} className="hover:text-brand" rel="noopener noreferrer" target="_blank">{s.label}</a></li>)}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-slate-500">Social profiles coming soon.</p>
          )}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-3 py-6 text-[13px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} PulseFleet. All rights reserved.</p>
          <ul className="flex gap-5">
            <li><Link href="/privacy" className="hover:text-heading">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-heading">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-heading">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.label}><Link href={l.href} className="hover:text-brand">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
