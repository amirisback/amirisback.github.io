// i18n configuration
// Supported locales and default locale for the application

export const i18n = {
  defaultLocale: "id",
  locales: ["id", "en"],
} as const;

export type Locale = (typeof i18n)["locales"][number];

/**
 * Pick the locale for a first-time visitor from their browser languages.
 * Indonesian browsers get "id", every other language gets "en".
 */
export function resolveBrowserLocale(languages: readonly string[] | undefined): Locale | null {
  const primary = languages?.[0]?.toLowerCase();
  if (!primary) return null;
  return /^(id|in)\b/.test(primary) ? "id" : "en";
}
