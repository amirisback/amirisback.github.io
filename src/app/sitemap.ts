import type { MetadataRoute } from "next";
import { readContent } from "@/lib/content";
import { getProjectSlug } from "@/lib/projects";
import { seoConfig, toAbsoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

// lastModified is omitted on purpose: the build time is not a real content
// change date, and Google ignores lastmod values that prove inaccurate.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await readContent();

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${seoConfig.siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
      images: [toAbsoluteUrl("/img/hero.webp")],
    },
    {
      url: `${seoConfig.siteUrl}/cv`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const projectEntries: MetadataRoute.Sitemap = content.services.items.map((item) => ({
    url: `${seoConfig.siteUrl}/projects/${getProjectSlug(item.title)}`,
    changeFrequency: "monthly",
    priority: item.featured ? 0.8 : 0.6,
    ...(item.thumbnail ? { images: [toAbsoluteUrl(item.thumbnail)] } : {}),
  }));

  return [...staticEntries, ...projectEntries];
}
