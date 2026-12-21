import type { MetadataRoute } from "next";
import { industries } from "@/lib/data/industries";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteConfig.url}/`, priority: 1 },
    ...industries.map((i) => ({ url: `${siteConfig.url}/solutions/${i.slug}`, priority: 0.8 })),
  ];
}
