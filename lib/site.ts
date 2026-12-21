/**
 * Central site configuration. Contact details and social profiles are left
 * empty on purpose — add real values here when they exist and the footer
 * will render them automatically.
 */
export const siteConfig = {
  name: "PulseFleet",
  tagline: "Fleet management software for Indian businesses",
  description:
    "PulseFleet is fleet management software for schools and colleges, logistics and transport companies, and travel and car-rental operators. Track vehicles, manage drivers, trips, fuel and maintenance, and keep parents, travellers and customers updated.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pulsefleet.in",
  demoEndpoint: process.env.NEXT_PUBLIC_DEMO_ENDPOINT || "",
  contact: {
    email: "" as string,
    phone: "" as string,
    address: "" as string,
  },
  social: [] as { label: string; href: string }[],
};

export const navLinks = [
  { label: "Home", href: "/#top" },
  { label: "Solutions", href: "/#solutions", hasMenu: true },
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const fleetSizes = [
  { id: "1-10", label: "1–10 Vehicles" },
  { id: "11-50", label: "11–50 Vehicles" },
  { id: "51-100", label: "51–100 Vehicles" },
  { id: "100+", label: "100+ Vehicles" },
] as const;

export type FleetSizeId = (typeof fleetSizes)[number]["id"];
