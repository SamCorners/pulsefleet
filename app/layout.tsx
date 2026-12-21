import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "PulseFleet — Fleet Management Software for Schools, Logistics & Travel",
    template: "%s · PulseFleet",
  },
  description: siteConfig.description,
  keywords: [
    "fleet management software India", "school bus tracking", "GPS vehicle tracking", "logistics fleet software",
    "travel agency fleet software", "car rental management software", "truck tracking software",
  ],
  openGraph: {
    type: "website",
    siteName: "PulseFleet",
    title: "PulseFleet — Track every vehicle. Manage every trip.",
    description: siteConfig.description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "PulseFleet — Fleet Management Software", description: siteConfig.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0E3B2E", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
