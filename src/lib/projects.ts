import type { PortfolioData } from "@/lib/content";

export type ProjectItem = PortfolioData["services"]["items"][number];

export type ProjectCategoryId =
  | "all"
  | "featured"
  | "web-apps"
  | "templates"
  | "ecommerce"
  | "catalog"
  | "android"
  | "ai"
  | "opensource";

export interface ProjectCategoryOption {
  id: ProjectCategoryId;
  count: number;
}

/**
 * Generates a deterministic, URL-safe slug from a project title.
 */
export function getProjectSlug(title: string): string {
  const normalized = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return normalized || "project";
}

/**
 * Maps a project item into a concise high-level category group for filtering.
 */
export function getProjectCategory(item: ProjectItem): Exclude<ProjectCategoryId, "all" | "featured"> {
  const badge = (item.badge || "").toLowerCase();
  const title = item.title.toLowerCase();
  const icon = item.icon.toLowerCase();

  if (badge === "e-commerce" || title.includes("e-commerce")) {
    return "ecommerce";
  }

  if (badge === "katalog digital" || title.includes("katalog digital")) {
    return "catalog";
  }

  if (badge === "jenis website") {
    return "templates";
  }

  if (
    badge.includes("android") ||
    badge.includes("fintech") ||
    badge === "mobile & sdk" ||
    icon.includes("fa-android")
  ) {
    return "android";
  }

  if (/\bai\b/.test(badge) || badge === "computer vision") {
    return "ai";
  }

  if (
    badge === "open source" ||
    badge === "academic system" ||
    badge === "online exam" ||
    icon.includes("fa-github")
  ) {
    return "opensource";
  }

  return "web-apps";
}

/**
 * Returns unique category filter options with matching project counts.
 */
export function getProjectCategories(items: ProjectItem[]): ProjectCategoryOption[] {
  const counts: Record<ProjectCategoryId, number> = {
    all: items.length,
    featured: 0,
    "web-apps": 0,
    templates: 0,
    ecommerce: 0,
    catalog: 0,
    android: 0,
    ai: 0,
    opensource: 0,
  };

  for (const item of items) {
    if (item.featured) {
      counts.featured += 1;
    }
    const category = getProjectCategory(item);
    counts[category] += 1;
  }

  const order: ProjectCategoryId[] = [
    "all",
    "featured",
    "android",
    "ai",
    "opensource",
    "web-apps",
    "templates",
    "ecommerce",
    "catalog",
  ];

  return order
    .filter((id) => id === "all" || counts[id] > 0)
    .map((id) => ({ id, count: counts[id] }));
}

/**
 * Filters project items by search query and category id.
 */
export function filterProjects(
  items: ProjectItem[],
  options: {
    query?: string;
    category?: ProjectCategoryId;
    lang?: string;
  }
): ProjectItem[] {
  const normalizedQuery = (options.query || "").trim().toLowerCase();
  const category = options.category || "all";

  return items.filter((item) => {
    if (category === "featured" && !item.featured) {
      return false;
    }
    if (category !== "all" && category !== "featured" && getProjectCategory(item) !== category) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      item.title,
      item.description,
      item.description_id || "",
      item.badge || "",
      ...(item.tags || []),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

/**
 * Finds a project item matching the given slug.
 */
export function findProjectBySlug(
  items: ProjectItem[],
  slug: string
): ProjectItem | undefined {
  return items.find((item) => getProjectSlug(item.title) === slug);
}

/**
 * Returns related project items sharing the same category group.
 */
export function getRelatedProjects(
  items: ProjectItem[],
  target: ProjectItem,
  limit: number = 3
): ProjectItem[] {
  const targetSlug = getProjectSlug(target.title);
  const targetCategory = getProjectCategory(target);

  return items
    .filter(
      (item) =>
        getProjectSlug(item.title) !== targetSlug &&
        getProjectCategory(item) === targetCategory
    )
    .slice(0, limit);
}

/**
 * Returns localized display description for a project item.
 */
export function getProjectDescription(item: ProjectItem, lang?: string): string {
  return lang === "id" && item.description_id ? item.description_id : item.description;
}
