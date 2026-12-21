import type { MetadataRoute } from "next";
import { readContent } from "@/lib/content";
import { getProjectSlug } from "@/lib/projects";

export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://amirisback.github.io";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await readContent();
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/cv`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const projectEntries: MetadataRoute.Sitemap = content.services.items.map((item) => ({
    url: `${SITE_URL}/projects/${getProjectSlug(item.title)}`,
    lastModified,
    changeFrequency: "monthly",
    priority: item.featured ? 0.8 : 0.6,
  }));

  return [...staticEntries, ...projectEntries];
}
