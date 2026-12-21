import { Hero } from "@/components/site/hero";
import { Industries } from "@/components/site/industries";
import { ProductDemo } from "@/components/demo/product-demo";
import { Features } from "@/components/site/features";
import { ConnectedApps } from "@/components/site/connected-apps";
import { HowItWorks } from "@/components/site/how-it-works";
import { Benefits } from "@/components/site/benefits";
import { TrackingOptions } from "@/components/site/tracking-options";
import { Pricing } from "@/components/site/pricing";
import { Faq } from "@/components/site/faq";
import { DemoForm } from "@/components/site/demo-form";
import { faqs } from "@/lib/data/faq";
import { siteConfig } from "@/lib/site";

export default function Home() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "PulseFleet",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android, iOS",
      description: siteConfig.description,
      areaServed: "IN",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Industries />
      <ProductDemo />
      <Features />
      <ConnectedApps />
      <HowItWorks />
      <Benefits />
      <TrackingOptions />
      <Pricing />
      <Faq />
      <DemoForm />
    </>
  );
}
