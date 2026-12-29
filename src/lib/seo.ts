// SEO configuration and helpers
// Centralized SEO settings used across the application

import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { i18n } from "@/i18n/config";
import { resolveSiteUrl } from "@/lib/site-url";

// Base URL for the site — update in .env / .env.production for production
const SITE_URL = resolveSiteUrl(
  process.env.NEXT_PUBLIC_APP_URL,
  process.env.NODE_ENV === "production"
);
const SITE_NAME = process.env.NEXT_PUBLIC_APP_NAME || "Muhammad Faisal Amir";

export const seoConfig = {
  siteUrl: SITE_URL,
  siteName: SITE_NAME,
  defaultLocale: i18n.defaultLocale,
  locales: i18n.locales,
  alternateNames: ["Faisal Amir", "amirisback"],
  keywords: [
    "Muhammad Faisal Amir",
    "Faisal Amir",
    "amirisback",
    "Frogobox",
    "Senior Software Engineer",
    "Android Developer Indonesia",
    "Android Programmer",
    "Software Engineer Indonesia",
    "Kotlin",
    "Jetpack Compose",
    "Next.js",
    "TypeScript",
    "AI-Assisted Development",
    "AI Agents",
  ],
} as const;

// Stable node ids so every page's JSON-LD refers to the same person and site
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * Turn a site-relative asset path into an absolute URL
 */
export function toAbsoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) {
    return path;
  }
  return `${seoConfig.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Generate author, keywords and search engine verification metadata
 * shared by all pages
 */
export function generateBaseMetadata(): Metadata {
  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  return {
    applicationName: seoConfig.siteName,
    authors: [{ name: seoConfig.siteName, url: seoConfig.siteUrl }],
    creator: seoConfig.siteName,
    publisher: seoConfig.siteName,
    category: "technology",
    keywords: [...seoConfig.keywords],
    ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  };
}

/**
 * Generate canonical URL without locale prefixes
 */
export function generateAlternates(pathname: string) {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return {
    canonical: `${seoConfig.siteUrl}${cleanPath}`,
  };
}

/**
 * Generate Open Graph metadata for a page
 */
export function generateOgMetadata({
  title,
  description,
  locale,
  pathname = "",
  images,
}: {
  title: string;
  description: string;
  locale: Locale;
  pathname?: string;
  images?: string[];
}): Metadata["openGraph"] {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return {
    title,
    description,
    siteName: seoConfig.siteName,
    locale: locale === "id" ? "id_ID" : "en_US",
    alternateLocale: seoConfig.locales
      .filter((l) => l !== locale)
      .map((l) => (l === "id" ? "id_ID" : "en_US")),
    type: "website",
    url: `${seoConfig.siteUrl}${cleanPath}`,
    images: images ?? [
      {
        url: `${seoConfig.siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  };
}

/**
 * Generate Twitter Card metadata
 */
export function generateTwitterMetadata({
  title,
  description,
  images,
}: {
  title: string;
  description: string;
  images?: string[];
}): Metadata["twitter"] {
  return {
    card: "summary_large_image",
    site: "@faisalamircs",
    creator: "@faisalamircs",
    title,
    description,
    images: images ?? [`${seoConfig.siteUrl}/og-image.png`],
  };
}

/**
 * Generate JSON-LD structured data for a WebSite
 */
export function generateWebsiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: seoConfig.siteName,
    alternateName: [...seoConfig.alternateNames],
    url: `${seoConfig.siteUrl}/`,
    publisher: { "@id": PERSON_ID },
    inLanguage: locale === "id" ? "id-ID" : "en-US",
  };
}

/**
 * Generate JSON-LD structured data for a Person (portfolio owner)
 */
export function generatePersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: seoConfig.siteName,
    alternateName: [...seoConfig.alternateNames],
    url: seoConfig.siteUrl,
    image: `${seoConfig.siteUrl}/img/hero.webp`,
    jobTitle: "Senior Software Engineer",
    description:
      "Software Engineer specializing in Native Android (Kotlin, Jetpack Compose) and Modern Web (Next.js, TypeScript), using AI agents in day-to-day development.",
    knowsAbout: [
      "Android Development",
      "Kotlin",
      "Jetpack Compose",
      "Clean Architecture",
      "Next.js",
      "TypeScript",
      "AI-Assisted Development",
    ],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Telkom University" },
    sameAs: [
      "https://github.com/amirisback",
      "https://www.linkedin.com/in/faisalamircs/",
      "https://medium.com/@faisalamircs",
      "https://x.com/faisalamircs",
      "https://www.instagram.com/faisalamircs/",
      "https://www.youtube.com/channel/UCl6r1ZXaZNY1ED0rd1rtJxg",
    ],
  };
}

/**
 * Generate JSON-LD structured data for a ProfilePage (CV / Resume)
 */
export function generateProfilePageJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `Curriculum Vitae — ${seoConfig.siteName}`,
    url: `${seoConfig.siteUrl}/cv`,
    inLanguage: locale === "id" ? "id-ID" : "en-US",
    mainEntity: generatePersonJsonLd(),
  };
}

/**
 * Generate JSON-LD structured data for a Project / Case Study page
 */
export function generateProjectJsonLd({
  slug,
  title,
  description,
  url,
  githubUrl,
  image,
  tags,
}: {
  slug: string;
  title: string;
  description: string;
  url?: string;
  githubUrl?: string;
  image?: string;
  tags?: string[];
}) {
  const canonicalUrl = `${seoConfig.siteUrl}/projects/${slug}`;
  return {
    "@context": "https://schema.org",
    "@type": githubUrl ? "SoftwareSourceCode" : "CreativeWork",
    name: title,
    description,
    url: url || canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    ...(githubUrl ? { codeRepository: githubUrl } : {}),
    ...(image
      ? {
          image: toAbsoluteUrl(image),
        }
      : {}),
    ...(tags && tags.length > 0 ? { keywords: tags.join(", ") } : {}),
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: seoConfig.siteName,
      url: seoConfig.siteUrl,
    },
  };
}

/**
 * Generate JSON-LD breadcrumbs (Home > ... > current page)
 */
export function generateBreadcrumbJsonLd(items: Array<{ name: string; pathname: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${seoConfig.siteUrl}${item.pathname}`,
    })),
  };
}

/**
 * Generate full SEO metadata for a page
 * Combines title, description, Open Graph, Twitter, alternates
 */
export function generatePageSeo({
  title,
  description,
  locale,
  pathname = "",
  images,
  noIndex = false,
}: {
  title: string;
  description: string;
  locale: Locale;
  pathname?: string;
  images?: string[];
  noIndex?: boolean;
}): Metadata {
  const fullTitle =
    pathname === "" || pathname === "/" ? title : `${title} — ${seoConfig.siteName}`;

  return {
    metadataBase: new URL(seoConfig.siteUrl),
    title: fullTitle,
    description,
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          "max-image-preview": "large" as const,
          "max-snippet": -1,
          "max-video-preview": -1,
        },
    icons: {
      icon: [
        { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
        { url: "/icon-192x192.svg", sizes: "192x192", type: "image/svg+xml" },
        { url: "/icon-512x512.svg", sizes: "512x512", type: "image/svg+xml" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    alternates: generateAlternates(pathname),
    openGraph: generateOgMetadata({ title: fullTitle, description, locale, pathname, images }),
    twitter: generateTwitterMetadata({ title: fullTitle, description, images }),
  };
}
