import type { MetadataRoute } from "next";
import { BRANDS } from "@/data/brands";
import { SITE_CONFIG } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-26T00:00:00.000Z");

  const brandUrls: MetadataRoute.Sitemap = BRANDS.map((brand) => ({
    url: `${SITE_CONFIG.domain}/brands/${brand.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    {
      url: SITE_CONFIG.domain,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...brandUrls,
  ];
}
