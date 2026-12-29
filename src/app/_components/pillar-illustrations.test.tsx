import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import {
  AndroidPillarIllustration,
  WebPillarIllustration,
  ModularPillarIllustration,
  AiPillarIllustration,
} from "./pillar-illustrations";

describe("pillar-illustrations", () => {
  it.each([
    { Component: AndroidPillarIllustration, testId: "illustration-pillar-android", labels: ["@Composable"] },
    { Component: WebPillarIllustration, testId: "illustration-pillar-web", labels: ["TS"] },
    { Component: ModularPillarIllustration, testId: "illustration-pillar-modular", labels: ["AES-256"] },
    {
      Component: AiPillarIllustration,
      testId: "illustration-pillar-ai",
      labels: ["Claude", "Codex", "Antigravity", "Hermes", "9Router + Skills"],
    },
  ])("renders $testId as a decorative SVG matching its card", ({ Component, testId, labels }) => {
    render(<Component className="custom-class" />);
    const svg = screen.getByTestId(testId);
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("focusable", "false");
    expect(svg).toHaveClass("pointer-events-none", "custom-class");
    for (const label of labels) {
      expect(svg).toHaveTextContent(label);
    }
  });

  it("renders without a custom class", () => {
    render(<AiPillarIllustration />);
    expect(screen.getByTestId("illustration-pillar-ai")).toHaveClass("select-none");
  });
});
