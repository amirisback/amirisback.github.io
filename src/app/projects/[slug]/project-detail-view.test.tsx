import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { ProjectDetailView } from "./project-detail-view";
import idDict from "@/dictionaries/id.json";
import enDict from "@/dictionaries/en.json";

vi.mock("@/lib/i18n-actions", () => ({
  setLocaleAction: vi.fn().mockResolvedValue(undefined),
}));

describe("ProjectDetailView", () => {
  const project = {
    icon: "fas fa-calculator",
    title: "Life Calculator Financial",
    description: "English description.",
    description_id: "Deskripsi Bahasa Indonesia.",
    delay: "0.2s",
    url: "https://financial-math-amir.vercel.app/",
    githubUrl: "https://github.com/amirisback/financial-math",
    thumbnail: "/img/projects/life-calculator-financial.webp",
    badge: "Financial Engine",
    featured: true,
    tags: ["Next.js", "TypeScript"],
  };

  const related = [
    {
      icon: "fas fa-cash-register",
      title: "KulaPOS",
      description: "POS app.",
      description_id: "Aplikasi POS.",
      delay: "0.1s",
      badge: "Web POS",
    },
  ];

  it("renders project overview, tags, links, and switches locale", async () => {
    render(
      <ProjectDetailView
        project={project}
        relatedProjects={related}
        initialLocale="id"
        dictionaries={{ id: idDict, en: enDict }}
      />
    );

    expect(screen.getByRole("heading", { name: "Life Calculator Financial" })).toBeInTheDocument();
    expect(screen.getByText("Deskripsi Bahasa Indonesia.")).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Buka Live Demo/i })).toHaveAttribute(
      "href",
      project.url
    );
    expect(screen.getByRole("link", { name: /Lihat Source Code/i })).toHaveAttribute(
      "href",
      project.githubUrl
    );
    expect(screen.getByText("KulaPOS")).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "EN" }));
    });
    expect(screen.getByText("English description.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Open Live Demo/i })).toBeInTheDocument();
  });
});
