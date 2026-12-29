import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Hero } from "./hero";

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    fill: _fill,
    preload: _preload,
    priority: _priority,
    unoptimized: _unoptimized,
    ...props
  }: {
    src: string;
    alt?: string;
    fill?: boolean;
    preload?: boolean;
    priority?: boolean;
    unoptimized?: boolean;
    [key: string]: unknown;
  }) => {
    void _fill;
    void _preload;
    void _priority;
    void _unoptimized;
    return <img src={src} alt={alt || ""} {...props} />;
  },
}));

// Mock TypingText since it is tested separately
vi.mock("./typing-text", () => ({
  TypingText: ({ texts }: { texts: string[] }) => (
    <span data-testid="mock-typing">{texts.join(", ")}</span>
  ),
}));

describe("Hero Component", () => {
  const mockHeroData = {
    greeting: "Hello, I am",
    name: "Muhammad Faisal Amir",
    typedTexts: ["Android Developer", "Kotlin Enthusiast"],
    heroImage: "img/hero.png",
    videoBackground: "1eeqZNn-k0Y",
    buttons: [
      { label: "CV", href: "/docs/cv.pdf" },
      { label: "GitHub", href: "https://github.com" },
    ],
  };

  it("should render greeting and name correctly", () => {
    render(<Hero data={mockHeroData} />);

    expect(screen.getByText("Hello, I am")).toBeInTheDocument();
    expect(screen.getByText("Muhammad Faisal Amir")).toBeInTheDocument();
    expect(screen.getByTestId("mock-typing").textContent).toBe(
      "Android Developer, Kotlin Enthusiast"
    );
  });

  it("should render action buttons with correct href", () => {
    render(<Hero data={mockHeroData} />);

    const cvBtn = screen.getByText("CV");
    const githubBtn = screen.getByText("GitHub");

    expect(cvBtn).toHaveAttribute("href", "/docs/cv.pdf");
    expect(githubBtn).toHaveAttribute("href", "https://github.com");
  });

  it("should show role availability and a localized contact button", () => {
    render(
      <Hero
        data={{ ...mockHeroData, buttons: [{ label: "Contact", href: "#contact" }] }}
        dict={{ hero: { openTo: "Open to roles", contactMe: "Discuss a Role" } }}
      />
    );

    expect(screen.getByTestId("hero-open-to")).toHaveTextContent("Open to roles");
    expect(screen.getByText("Discuss a Role")).toHaveAttribute("href", "#contact");
  });

  it("should render video background iframe when videoBackground is provided", () => {
    render(<Hero data={mockHeroData} />);

    const iframe = document.getElementById("hero-youtube-video");
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute(
      "src",
      expect.stringContaining("https://www.youtube.com/embed/1eeqZNn-k0Y")
    );
  });

  it("should not render iframe when videoBackground is empty", () => {
    const dataWithoutVideo = { ...mockHeroData, videoBackground: undefined };
    render(<Hero data={dataWithoutVideo} />);

    const iframe = document.getElementById("hero-youtube-video");
    expect(iframe).not.toBeInTheDocument();
  });

  it("should render 3D kinetic background canvas and 3D avatar tilt container", () => {
    render(<Hero data={mockHeroData} />);

    const canvas = screen.getByTestId("hero-background-3d");
    expect(canvas).toBeInTheDocument();

    const avatarTilt = screen.getByTestId("hero-avatar-tilt");
    expect(avatarTilt).toBeInTheDocument();

    // Verify 3D spatial tech badges
    expect(screen.getByTestId("hero-badge-android")).toBeInTheDocument();
    expect(screen.getByTestId("hero-badge-nextjs")).toBeInTheDocument();
    expect(screen.getByTestId("hero-badge-architect")).toBeInTheDocument();

    // Verify 3D gyroscopic orbital rings
    expect(screen.getByTestId("hero-orbit-ring-1")).toBeInTheDocument();
    expect(screen.getByTestId("hero-orbit-ring-2")).toBeInTheDocument();
  });

  it("should render decorative home illustration with aria-hidden", () => {
    render(<Hero data={mockHeroData} />);
    const illustration = screen.getByTestId("illustration-home");
    expect(illustration).toBeInTheDocument();
    expect(illustration).toHaveAttribute("aria-hidden", "true");
  });
});
