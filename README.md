# PulseFleet — landing page

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Recharts · Lucide.

## Run it

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # production build (Node server)
npm run build:static   # fully static site in /out (any static host)
```

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap, robots |
| `NEXT_PUBLIC_DEMO_ENDPOINT` | URL that receives demo requests as JSON `POST`. While empty, the form runs in **preview mode**: it validates but never pretends to submit. |

## Where things live

```
app/                    page, layout (SEO metadata), /solutions/[slug], /privacy, /terms, sitemap, robots
components/site/        navbar, hero, industries, features, connected apps, how it works,
                        benefits, tracking options, pricing, faq, demo form, footer
components/demo/        interactive product tour (7 tabs, Recharts)
components/industries/  per-industry admin + end-user previews
components/visuals/     fleet map (SVG), vehicle illustrations, device frames
components/ui/          button, badge/preview label, section heading, reveal (shadcn-style primitives)
lib/data/               industries, features, FAQ, sample fleet data  ← edit content here
lib/site.ts             contact details, social links, nav, fleet sizes
```

**Add an industry:** append an object to `lib/data/industries.ts` and (optionally) a preview in
`components/industries/previews.tsx`. Tabs, nav menu, footer, form options, solution pages and sitemap update automatically.

**Contact details / social links:** left empty on purpose in `lib/site.ts`; the footer shows them once filled in.

**Photography:** vehicles are original SVG illustrations so nothing breaks. To use real photos, drop them in
`public/` and swap `VehicleScene` for `next/image`.

## Content rules followed
- No testimonials, client logos, customer counts, awards, prices or savings claims.
- All dashboard data is fictional and every preview is labelled "sample data".
- Privacy / Terms pages are placeholders — have them drafted by a legal professional before launch.
- Accessibility: keyboard tabs (arrow keys), skip link, labelled form errors, reduced-motion support (map vehicles freeze, animations off).
