import type { MetadataRoute } from "next";
import { seoConfig } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Keep /_next/ crawlable: Google needs its CSS & JS to render the pages
        disallow: ["/api/", "/cms", "/private/"],
      },
    ],
    sitemap: `${seoConfig.siteUrl}/sitemap.xml`,
    host: seoConfig.siteUrl,
  };
}
