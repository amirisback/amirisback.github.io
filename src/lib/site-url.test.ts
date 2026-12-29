import { describe, it, expect } from "vitest";
import { DEFAULT_SITE_URL, isLocalUrl, resolveSiteUrl } from "./site-url";

describe("isLocalUrl", () => {
  it("detects local dev servers only", () => {
    expect(isLocalUrl("http://localhost:3000")).toBe(true);
    expect(isLocalUrl("http://127.0.0.1:3000")).toBe(true);
    expect(isLocalUrl("https://amirisback.github.io")).toBe(false);
    expect(isLocalUrl("not a url")).toBe(false);
  });
});

describe("resolveSiteUrl", () => {
  it("never returns localhost in production", () => {
    expect(resolveSiteUrl("http://localhost:3000", true)).toBe(DEFAULT_SITE_URL);
  });

  it("keeps localhost during development", () => {
    expect(resolveSiteUrl("http://localhost:3000", false)).toBe("http://localhost:3000");
  });

  it("uses the configured domain and strips trailing slashes", () => {
    expect(resolveSiteUrl("https://example.com/", true)).toBe("https://example.com");
  });

  it("falls back to the default when unset or blank", () => {
    expect(resolveSiteUrl(undefined, true)).toBe(DEFAULT_SITE_URL);
    expect(resolveSiteUrl(" ", false)).toBe(DEFAULT_SITE_URL);
  });
});
