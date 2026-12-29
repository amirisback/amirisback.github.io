import { describe, it, expect } from "vitest";
import {
  getProjectSlug,
  getProjectCategory,
  getProjectCategories,
  filterProjects,
  findProjectBySlug,
  getRelatedProjects,
  getProjectDescription,
  type ProjectItem,
} from "./projects";

const SAMPLE_ITEMS: ProjectItem[] = [
  {
    icon: "fas fa-calculator",
    title: "Life Calculator Financial",
    description: "Financial math engine",
    description_id: "Mesin kalkulasi finansial",
    delay: "0.2s",
    featured: true,
    badge: "Financial Engine",
    tags: ["Next.js", "TypeScript"],
    url: "https://financial-math-amir.vercel.app/",
  },
  {
    icon: "fas fa-shopping-bag",
    title: "E-Commerce (Toko Online) — Sora Botanica",
    description: "D2C online store",
    description_id: "Toko online D2C",
    delay: "0.2s",
    badge: "E-Commerce",
  },
  {
    icon: "fas fa-th-large",
    title: "Katalog Digital — Konveksi",
    description: "Product catalog",
    delay: "0.3s",
    badge: "Katalog Digital",
  },
  {
    icon: "fas fa-building",
    title: "Company Profile — PT Arka",
    description: "Corporate profile",
    delay: "0.3s",
    badge: "Jenis Website",
  },
  {
    icon: "fab fa-android",
    title: "KoinWorks",
    description: "Fintech Android app",
    delay: "0.4s",
    badge: "Fintech",
  },
  {
    icon: "fab fa-android",
    title: "frogo-sdk",
    description: "Core Android toolkit",
    delay: "0.4s",
    badge: "Open Source",
  },
  {
    icon: "fab fa-github",
    title: "Finpro Management System",
    description: "Academic thesis system",
    delay: "0.3s",
    badge: "Academic System",
  },
];

describe("projects lib", () => {
  it("generates deterministic URL-safe slugs", () => {
    expect(getProjectSlug("Life Calculator Financial")).toBe("life-calculator-financial");
    expect(getProjectSlug("E-Commerce (Toko Online) — Sora Botanica")).toBe(
      "e-commerce-toko-online-sora-botanica"
    );
    expect(getProjectSlug("!!!")).toBe("project");
  });

  it("maps items to category groups", () => {
    expect(getProjectCategory(SAMPLE_ITEMS[0])).toBe("web-apps");
    expect(getProjectCategory(SAMPLE_ITEMS[1])).toBe("ecommerce");
    expect(getProjectCategory(SAMPLE_ITEMS[2])).toBe("catalog");
    expect(getProjectCategory(SAMPLE_ITEMS[3])).toBe("templates");
    expect(getProjectCategory(SAMPLE_ITEMS[4])).toBe("android");
    expect(getProjectCategory(SAMPLE_ITEMS[5])).toBe("android");
    expect(getProjectCategory(SAMPLE_ITEMS[6])).toBe("opensource");
  });

  it("groups AI and computer vision projects under ai", () => {
    const base = SAMPLE_ITEMS[0];
    expect(getProjectCategory({ ...base, badge: "AI Video Tool" })).toBe("ai");
    expect(getProjectCategory({ ...base, badge: "Computer Vision" })).toBe("ai");
    expect(getProjectCategory({ ...base, badge: "Email Tool" })).toBe("web-apps");
  });

  it("builds category options with counts", () => {
    const categories = getProjectCategories(SAMPLE_ITEMS);
    expect(categories.find((c) => c.id === "all")?.count).toBe(7);
    expect(categories.find((c) => c.id === "featured")?.count).toBe(1);
    expect(categories.find((c) => c.id === "android")?.count).toBe(2);
    expect(categories.find((c) => c.id === "ecommerce")?.count).toBe(1);
  });

  it("filters by category and search query across EN/ID descriptions and tags", () => {
    expect(filterProjects(SAMPLE_ITEMS, { category: "featured" })).toHaveLength(1);
    expect(filterProjects(SAMPLE_ITEMS, { category: "android" })).toHaveLength(2);
    expect(filterProjects(SAMPLE_ITEMS, { query: "kalkulasi" })).toHaveLength(1);
    expect(filterProjects(SAMPLE_ITEMS, { query: "typescript" })).toHaveLength(1);
    expect(filterProjects(SAMPLE_ITEMS, { category: "templates", query: "sora" })).toHaveLength(0);
    expect(filterProjects(SAMPLE_ITEMS, { category: "all", query: "  " })).toHaveLength(7);
  });

  it("finds project by slug and returns related items", () => {
    const found = findProjectBySlug(SAMPLE_ITEMS, "koinworks");
    expect(found?.title).toBe("KoinWorks");
    expect(findProjectBySlug(SAMPLE_ITEMS, "missing")).toBeUndefined();

    const related = getRelatedProjects(SAMPLE_ITEMS, SAMPLE_ITEMS[4], 3);
    expect(related.map((r) => r.title)).toEqual(["frogo-sdk"]);
  });

  it("returns localized project description with fallback", () => {
    expect(getProjectDescription(SAMPLE_ITEMS[0], "id")).toBe("Mesin kalkulasi finansial");
    expect(getProjectDescription(SAMPLE_ITEMS[0], "en")).toBe("Financial math engine");
    expect(getProjectDescription(SAMPLE_ITEMS[2], "id")).toBe("Product catalog");
  });
});
