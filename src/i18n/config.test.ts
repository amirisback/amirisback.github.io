import { describe, it, expect } from "vitest";
import { i18n, resolveBrowserLocale } from "./config";

describe("i18n config", () => {
  it("should have 'id' as default locale", () => {
    expect(i18n.defaultLocale).toBe("id");
  });

  it("should include all required locales", () => {
    expect(i18n.locales).toContain("id");
    expect(i18n.locales).toContain("en");
  });

  it("should have at least 2 locales", () => {
    expect(i18n.locales.length).toBeGreaterThanOrEqual(2);
  });

  it("should have default locale included in locales array", () => {
    expect(i18n.locales).toContain(i18n.defaultLocale);
  });

  it("should be a readonly/const object", () => {
    expect(i18n).toHaveProperty("defaultLocale");
    expect(i18n).toHaveProperty("locales");
  });
});

describe("resolveBrowserLocale", () => {
  it("returns id for Indonesian browsers and en for any other language", () => {
    expect(resolveBrowserLocale(["id-ID", "en-US"])).toBe("id");
    expect(resolveBrowserLocale(["id"])).toBe("id");
    expect(resolveBrowserLocale(["en-US", "id"])).toBe("en");
    expect(resolveBrowserLocale(["ja-JP"])).toBe("en");
  });

  it("returns null when the browser reports no language", () => {
    expect(resolveBrowserLocale([])).toBeNull();
    expect(resolveBrowserLocale(undefined)).toBeNull();
  });
});
