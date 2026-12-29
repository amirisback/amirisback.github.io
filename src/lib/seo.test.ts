import { describe, it, expect, vi, afterEach } from "vitest";
import {
  generateAlternates,
  generateOgMetadata,
  generateTwitterMetadata,
  generateWebsiteJsonLd,
  generatePersonJsonLd,
  generateProfilePageJsonLd,
  generateProjectJsonLd,
  generatePageSeo,
  generateBaseMetadata,
  generateBreadcrumbJsonLd,
  toAbsoluteUrl,
  seoConfig,
} from "./seo";

// ============================================================
// generateAlternates
// ============================================================
describe("generateAlternates", () => {
  it("should generate canonical URL without locale prefix", () => {
    const result = generateAlternates("/about");
    expect(result.canonical).toBe(`${seoConfig.siteUrl}/about`);
  });

  it("should handle root pathname correctly", () => {
    const result = generateAlternates("");
    expect(result.canonical).toBe(`${seoConfig.siteUrl}/`);
  });

  it("should handle slash pathname correctly", () => {
    const result = generateAlternates("/");
    expect(result.canonical).toBe(`${seoConfig.siteUrl}/`);
  });
});

// ============================================================
// generateOgMetadata
// ============================================================
describe("generateOgMetadata", () => {
  it("should return correct OG locale for 'id'", () => {
    const result = generateOgMetadata({
      title: "Test",
      description: "Desc",
      locale: "id",
    });
    expect(result?.locale).toBe("id_ID");
  });

  it("should return correct OG locale for 'en'", () => {
    const result = generateOgMetadata({
      title: "Test",
      description: "Desc",
      locale: "en",
    });
    expect(result?.locale).toBe("en_US");
  });

  it("should set siteName from seoConfig", () => {
    const result = generateOgMetadata({
      title: "Test",
      description: "Desc",
      locale: "id",
    });
    expect(result?.siteName).toBe(seoConfig.siteName);
  });

  it("should set type as 'website'", () => {
    const result = generateOgMetadata({
      title: "Test",
      description: "Desc",
      locale: "id",
    });
    expect(result).toMatchObject({ type: "website" });
  });

  it("should include alternateLocale excluding current locale", () => {
    const result = generateOgMetadata({
      title: "Test",
      description: "Desc",
      locale: "id",
    });
    expect(result?.alternateLocale).toContain("en_US");
    expect(result?.alternateLocale).not.toContain("id_ID");
  });

  it("should use provided images when given", () => {
    const customImages = ["/custom-image.png"];
    const result = generateOgMetadata({
      title: "Test",
      description: "Desc",
      locale: "id",
      images: customImages,
    });
    expect(result?.images).toEqual(customImages);
  });

  it("should use default OG image when no images provided", () => {
    const result = generateOgMetadata({
      title: "Test",
      description: "Desc",
      locale: "id",
    });
    expect(result?.images).toBeDefined();
    expect(Array.isArray(result?.images)).toBe(true);
  });

  it("should construct URL with pathname", () => {
    const result = generateOgMetadata({
      title: "Test",
      description: "Desc",
      locale: "en",
      pathname: "/about",
    });
    expect(result?.url).toBe(`${seoConfig.siteUrl}/about`);
  });
});

// ============================================================
// generateTwitterMetadata
// ============================================================
describe("generateTwitterMetadata", () => {
  it("should return summary_large_image card type", () => {
    const result = generateTwitterMetadata({
      title: "Test",
      description: "Desc",
    });
    expect(result).toMatchObject({ card: "summary_large_image" });
  });

  it("should set title and description", () => {
    const result = generateTwitterMetadata({
      title: "My Title",
      description: "My Description",
    });
    expect(result?.title).toBe("My Title");
    expect(result?.description).toBe("My Description");
  });

  it("should include OG image in images array", () => {
    const result = generateTwitterMetadata({
      title: "Test",
      description: "Desc",
    });
    expect(result?.images).toBeDefined();
    expect(Array.isArray(result?.images)).toBe(true);
    expect((result?.images as string[]).length).toBeGreaterThan(0);
  });
});

// ============================================================
// generateWebsiteJsonLd
// ============================================================
describe("generateWebsiteJsonLd", () => {
  it("should return WebSite schema type", () => {
    const result = generateWebsiteJsonLd("id");
    expect(result["@type"]).toBe("WebSite");
    expect(result["@context"]).toBe("https://schema.org");
  });

  it("should set correct inLanguage for 'id'", () => {
    const result = generateWebsiteJsonLd("id");
    expect(result.inLanguage).toBe("id-ID");
  });

  it("should set correct inLanguage for 'en'", () => {
    const result = generateWebsiteJsonLd("en");
    expect(result.inLanguage).toBe("en-US");
  });

  it("should use siteUrl for URL", () => {
    const result = generateWebsiteJsonLd("en");
    expect(result.url).toBe(`${seoConfig.siteUrl}/`);
  });
});

// ============================================================
// generatePersonJsonLd
// ============================================================
describe("generatePersonJsonLd", () => {
  it("should return Person schema type", () => {
    const result = generatePersonJsonLd();
    expect(result["@type"]).toBe("Person");
    expect(result["@context"]).toBe("https://schema.org");
  });

  it("should use siteUrl for url", () => {
    const result = generatePersonJsonLd();
    expect(result.url).toBe(seoConfig.siteUrl);
  });

  it("should use siteName for name", () => {
    const result = generatePersonJsonLd();
    expect(result.name).toBe(seoConfig.siteName);
  });

  it("should include image URL and social sameAs links", () => {
    const result = generatePersonJsonLd();
    expect(result.image).toContain(seoConfig.siteUrl);
    expect(result.sameAs.length).toBeGreaterThan(0);
    expect(result.sameAs).toContain("https://github.com/amirisback");
  });
});

// ============================================================
// generatePageSeo
// ============================================================
describe("generatePageSeo", () => {
  it("should set noIndex robots when noIndex is true", () => {
    const result = generatePageSeo({
      title: "Test",
      description: "Desc",
      locale: "id",
      noIndex: true,
    });
    expect(result.robots).toEqual({ index: false, follow: false });
  });

  it("should set indexable robots when noIndex is false", () => {
    const result = generatePageSeo({
      title: "Test",
      description: "Desc",
      locale: "id",
      noIndex: false,
    });
    expect(result.robots).toMatchObject({ index: true, follow: true });
  });

  it("should append siteName for non-root pages", () => {
    const result = generatePageSeo({
      title: "About",
      description: "About page",
      locale: "id",
      pathname: "/about",
    });
    expect(result.title).toContain("About");
    expect(result.title).toContain(seoConfig.siteName);
  });

  it("should use title without siteName for root page", () => {
    const result = generatePageSeo({
      title: "Home Title",
      description: "Home",
      locale: "id",
      pathname: "",
    });
    expect(result.title).toBe("Home Title");
  });

  it("should include alternates", () => {
    const result = generatePageSeo({
      title: "Test",
      description: "Desc",
      locale: "id",
    });
    expect(result.alternates).toBeDefined();
    expect(result.alternates?.canonical).toBeDefined();
  });

  it("should include openGraph metadata", () => {
    const result = generatePageSeo({
      title: "Test",
      description: "Desc",
      locale: "id",
    });
    expect(result.openGraph).toBeDefined();
  });

  it("should include twitter metadata", () => {
    const result = generatePageSeo({
      title: "Test",
      description: "Desc",
      locale: "id",
    });
    expect(result.twitter).toBeDefined();
  });
});

// ============================================================
// seoConfig
// ============================================================
describe("seoConfig", () => {
  it("should have required properties", () => {
    expect(seoConfig).toHaveProperty("siteUrl");
    expect(seoConfig).toHaveProperty("siteName");
    expect(seoConfig).toHaveProperty("defaultLocale");
    expect(seoConfig).toHaveProperty("locales");
  });

  it("should have siteUrl as a valid URL string", () => {
    expect(typeof seoConfig.siteUrl).toBe("string");
    expect(seoConfig.siteUrl).toMatch(/^https?:\/\//);
  });
});

describe("toAbsoluteUrl", () => {
  it("prefixes relative paths and keeps absolute URLs", () => {
    expect(toAbsoluteUrl("/a.png")).toBe(`${seoConfig.siteUrl}/a.png`);
    expect(toAbsoluteUrl("a.png")).toBe(`${seoConfig.siteUrl}/a.png`);
    expect(toAbsoluteUrl("https://example.com/a.png")).toBe("https://example.com/a.png");
  });
});

describe("generateBaseMetadata", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("includes author and keywords", () => {
    vi.stubEnv("NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION", "");
    const result = generateBaseMetadata();
    expect(result.creator).toBe(seoConfig.siteName);
    expect(result.keywords).toContain("amirisback");
    expect(result.verification).toBeUndefined();
  });

  it("adds the Google verification tag when configured", () => {
    vi.stubEnv("NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION", "token");
    expect(generateBaseMetadata().verification).toEqual({ google: "token" });
  });
});

describe("generateBreadcrumbJsonLd", () => {
  it("numbers items and uses absolute URLs", () => {
    const result = generateBreadcrumbJsonLd([
      { name: "Home", pathname: "/" },
      { name: "Demo", pathname: "/projects/demo" },
    ]);
    expect(result.itemListElement).toHaveLength(2);
    expect(result.itemListElement[1]).toMatchObject({
      position: 2,
      item: `${seoConfig.siteUrl}/projects/demo`,
    });
  });
});

describe("generateProfilePageJsonLd & generateProjectJsonLd", () => {
  it("builds ProfilePage JSON-LD with Person mainEntity", () => {
    const schema = generateProfilePageJsonLd("en");
    expect(schema["@type"]).toBe("ProfilePage");
    expect(schema.url).toBe(`${seoConfig.siteUrl}/cv`);
    expect(schema.inLanguage).toBe("en-US");
    expect(schema.mainEntity["@type"]).toBe("Person");
  });

  it("builds SoftwareSourceCode when githubUrl exists and CreativeWork otherwise", () => {
    const repoSchema = generateProjectJsonLd({
      slug: "demo-app",
      title: "Demo App",
      description: "Desc",
      githubUrl: "https://github.com/amirisback/demo-app",
      image: "/img/projects/demo.webp",
      tags: ["Next.js", "TypeScript"],
    });
    expect(repoSchema["@type"]).toBe("SoftwareSourceCode");
    expect(repoSchema.codeRepository).toBe("https://github.com/amirisback/demo-app");
    expect(repoSchema.image).toBe(`${seoConfig.siteUrl}/img/projects/demo.webp`);

    const workSchema = generateProjectJsonLd({
      slug: "web-app",
      title: "Web App",
      description: "Desc",
      image: "https://example.com/img.png",
    });
    expect(workSchema["@type"]).toBe("CreativeWork");
    expect(workSchema.image).toBe("https://example.com/img.png");
  });
});
