import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import ProjectDetailPage, { generateStaticParams, generateMetadata } from "./page";

vi.mock("@/lib/content", () => ({
  readContent: async () => ({
    services: {
      items: [
        {
          icon: "fas fa-calculator",
          title: "Life Calculator Financial",
          description: "Financial math engine",
          description_id: "Mesin kalkulasi finansial",
          delay: "0.2s",
          url: "https://financial-math-amir.vercel.app/",
          thumbnail: "/img/projects/life-calculator-financial.webp",
          badge: "Financial Engine",
          featured: true,
          tags: ["Next.js"],
        },
        {
          icon: "fas fa-cash-register",
          title: "KulaPOS",
          description: "POS app",
          description_id: "Aplikasi POS",
          delay: "0.1s",
          badge: "Web POS",
        },
      ],
    },
  }),
}));

vi.mock("@/lib/i18n-server", () => ({
  getCurrentLocale: async () => "en",
}));

vi.mock("@/lib/i18n-actions", () => ({
  setLocaleAction: vi.fn().mockResolvedValue(undefined),
}));

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

describe("ProjectDetailPage Server Component", () => {
  it("generates static params for all projects", async () => {
    const params = await generateStaticParams();
    expect(params).toEqual([
      { slug: "life-calculator-financial" },
      { slug: "kulapos" },
    ]);
  });

  it("generates metadata for existing and missing projects", async () => {
    const foundMeta = await generateMetadata({
      params: Promise.resolve({ slug: "life-calculator-financial" }),
    });
    expect(foundMeta.title).toContain("Life Calculator Financial");
    expect(foundMeta.openGraph).toBeDefined();

    const missingMeta = await generateMetadata({
      params: Promise.resolve({ slug: "does-not-exist" }),
    });
    expect(missingMeta.robots).toEqual({ index: false, follow: false });
  });

  it("renders ProjectDetailView and calls notFound for missing slug", async () => {
    const el = await ProjectDetailPage({
      params: Promise.resolve({ slug: "life-calculator-financial" }),
    });
    render(el);
    expect(screen.getByRole("heading", { name: "Life Calculator Financial" })).toBeInTheDocument();

    await expect(
      ProjectDetailPage({ params: Promise.resolve({ slug: "missing" }) })
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });
});
