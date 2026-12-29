import type { MetadataRoute } from "next";
import { BRANDS } from "@/data/brands";
import { NEWS_ITEMS } from "@/data/news";
import { SITE_CONFIG } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-29T00:00:00.000Z");

  const brandUrls: MetadataRoute.Sitemap = BRANDS.map((brand) => ({
    url: `${SITE_CONFIG.domain}/brands/${brand.slug}/`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const newsUrls: MetadataRoute.Sitemap = NEWS_ITEMS.map((item) => ({
    url: `${SITE_CONFIG.domain}/news/${item.slug}/`,
    lastModified: new Date(item.publishedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: `${SITE_CONFIG.domain}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.domain}/news/`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.9,
    },
    ...newsUrls,
    ...brandUrls,
  ];
}
