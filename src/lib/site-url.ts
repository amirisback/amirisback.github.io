// Resolves the public site URL used in canonical links, sitemap, robots and JSON-LD

export const DEFAULT_SITE_URL = "https://amirisback.github.io";

const LOCAL_HOSTNAMES = ["localhost", "127.0.0.1", "0.0.0.0", "[::1]"];

/**
 * Returns true when the URL points at a local dev server
 */
export function isLocalUrl(url: string): boolean {
  try {
    return LOCAL_HOSTNAMES.includes(new URL(url).hostname);
  } catch {
    return false;
  }
}

/**
 * Resolve the site URL without a trailing slash.
 * `bun run` preloads .env.development, so a production build can receive the
 * localhost URL. Publishing it would tell Google the real site is localhost.
 */
export function resolveSiteUrl(
  envUrl: string | undefined,
  isProduction: boolean
): string {
  const url = envUrl?.trim();
  if (!url || (isProduction && isLocalUrl(url))) {
    return DEFAULT_SITE_URL;
  }
  return url.replace(/\/+$/, "");
}
