import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import {
  HeroIllustration,
  AboutIllustration,
  ProjectsIllustration,
  ExperienceIllustration,
  BlogIllustration,
  ContactIllustration,
} from "./menu-illustrations";

const ILLUSTRATIONS = [
  {
    name: "HeroIllustration",
    Component: HeroIllustration,
    testId: "illustration-home",
    viewBox: "0 0 280 200",
    gradId: "illus-home-grad",
  },
  {
    name: "AboutIllustration",
    Component: AboutIllustration,
    testId: "illustration-about",
    viewBox: "0 0 240 112",
    gradId: "illus-about-grad",
  },
  {
    name: "ProjectsIllustration",
    Component: ProjectsIllustration,
    testId: "illustration-project",
    viewBox: "0 0 220 110",
    gradId: "illus-project-grad",
  },
  {
    name: "ExperienceIllustration",
    Component: ExperienceIllustration,
    testId: "illustration-experience",
    viewBox: "0 0 220 96",
    gradId: "illus-experience-grad",
  },
  {
    name: "BlogIllustration",
    Component: BlogIllustration,
    testId: "illustration-blog",
    viewBox: "0 0 220 104",
    gradId: "illus-blog-grad",
  },
  {
    name: "ContactIllustration",
    Component: ContactIllustration,
    testId: "illustration-contact",
    viewBox: "0 0 220 116",
    gradId: "illus-contact-grad",
  },
] as const;

describe("menu-illustrations", () => {
  it.each(ILLUSTRATIONS)(
    "renders $name with required accessibility, viewBox, and non-blocking attributes",
    ({ Component, testId, viewBox, gradId }) => {
      render(<Component className="custom-test-class" />);

      const svg = screen.getByTestId(testId);
      expect(svg.tagName.toLowerCase()).toBe("svg");
      expect(svg).toHaveAttribute("aria-hidden", "true");
      expect(svg).toHaveAttribute("focusable", "false");
      expect(svg).toHaveAttribute("viewBox", viewBox);
      expect(svg).toHaveAttribute("fill", "none");
      expect(svg.getAttribute("class")).toContain("pointer-events-none");
      expect(svg.getAttribute("class")).toContain("select-none");
      expect(svg.getAttribute("class")).toContain("custom-test-class");

      // Deterministic gradient ID present and zero SVG filters or SMIL tags
      expect(svg.querySelector(`defs linearGradient#${gradId}`)).not.toBeNull();
      expect(svg.querySelector("filter")).toBeNull();
      expect(svg.querySelector("animate")).toBeNull();
      expect(svg.querySelector("animateTransform")).toBeNull();
    }
  );

  it("uses unique gradient and defs IDs across all 6 illustrations when rendered together", () => {
    const { container } = render(
      <>
        <HeroIllustration />
        <AboutIllustration />
        <ProjectsIllustration />
        <ExperienceIllustration />
        <BlogIllustration />
        <ContactIllustration />
      </>
    );

    const defsIds = Array.from(container.querySelectorAll("defs [id]")).map((el) => el.id);
    expect(defsIds).toHaveLength(6);
    expect(new Set(defsIds).size).toBe(defsIds.length);
  });

  it("renders cleanly without optional className prop", () => {
    render(<HeroIllustration />);
    const svg = screen.getByTestId("illustration-home");
    expect(svg.getAttribute("class")).toBe("pointer-events-none select-none");
  });

  it("produces distinct markup across all 6 menu illustrations", () => {
    const markupSet = new Set<string>();
    for (const { Component, testId } of ILLUSTRATIONS) {
      const { unmount } = render(<Component />);
      markupSet.add(screen.getByTestId(testId).innerHTML);
      unmount();
    }
    expect(markupSet.size).toBe(6);
  });
});
