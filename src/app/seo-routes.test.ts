import { describe, it, expect, vi } from "vitest";
import { seoConfig } from "@/lib/seo";
import robots from "./robots";
import sitemap from "./sitemap";

vi.mock("@/lib/content", () => ({
  readContent: async () => ({
    services: {
      items: [
        { title: "KulaPOS", featured: true, thumbnail: "/img/projects/kulapos.webp" },
        { title: "Frogo SDK" },
      ],
    },
  }),
}));

describe("robots", () => {
  it("points to the sitemap and lets crawlers load CSS and JS", () => {
    const result = robots();
    expect(result.sitemap).toBe(`${seoConfig.siteUrl}/sitemap.xml`);
    expect(JSON.stringify(result.rules)).not.toContain("/_next/");
    expect(JSON.stringify(result.rules)).toContain("/cms");
  });
});

describe("sitemap", () => {
  it("lists home, CV and every project", async () => {
    const entries = await sitemap();
    expect(entries.map((entry) => entry.url)).toEqual([
      `${seoConfig.siteUrl}/`,
      `${seoConfig.siteUrl}/cv`,
      `${seoConfig.siteUrl}/projects/kulapos`,
      `${seoConfig.siteUrl}/projects/frogo-sdk`,
    ]);
  });

  it("adds absolute thumbnails and no made-up modification dates", async () => {
    const entries = await sitemap();
    expect(entries[2].images).toEqual([`${seoConfig.siteUrl}/img/projects/kulapos.webp`]);
    expect(entries[3].images).toBeUndefined();
    expect(entries.every((entry) => entry.lastModified === undefined)).toBe(true);
  });
});
