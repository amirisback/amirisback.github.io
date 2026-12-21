import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Blog } from "./blog";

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

vi.mock("./scroll-reveal", () => ({
  ScrollReveal: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe("Blog Component", () => {
  const mockBlogData = {
    posts: [
      {
        image: "https://miro.medium.com/cover.jpg",
        title: "Test Blog Post",
        author: "Amir",
        category: "Tech",
        date: "21-May-2026",
        comments: 5,
        excerpt: "This is a test post.",
        url: "https://medium.com/test",
        delay: "0.1s",
      },
    ],
  };

  const mockDict = {
    blog: {
      sectionLabel: "From Blog",
      sectionTitle: "Latest Posts",
      readMore: "Read details",
    },
  };

  it("should render blog entries and links correctly", () => {
    render(<Blog data={mockBlogData} dict={mockDict} />);

    expect(screen.getByText("From Blog")).toBeInTheDocument();
    expect(screen.getByText("Latest Posts")).toBeInTheDocument();

    expect(screen.getByText("Test Blog Post")).toBeInTheDocument();
    expect(screen.getByText("Amir")).toBeInTheDocument();
    expect(screen.getByText("Tech")).toBeInTheDocument();
    expect(screen.getByText("21-May-2026")).toBeInTheDocument();
    expect(screen.getByText("This is a test post.")).toBeInTheDocument();
    expect(screen.getByText("Read details")).toBeInTheDocument();

    const readMoreLink = screen.getByText("Read details").closest("a");
    expect(readMoreLink).toHaveAttribute("href", "https://medium.com/test");
  });

  it("should render subtle editorial micro-grid background pattern with proper accessibility attributes", () => {
    render(<Blog data={mockBlogData} dict={mockDict} />);
    const pattern = screen.getByTestId("blog-bg-pattern");
    expect(pattern).toBeInTheDocument();
    expect(pattern).toHaveAttribute("aria-hidden", "true");
    expect(pattern.className).toContain("pointer-events-none");
    expect(pattern.className).toContain("absolute");
  });

  it("should render decorative blog illustration with aria-hidden", () => {
    render(<Blog data={mockBlogData} dict={mockDict} />);
    const illustration = screen.getByTestId("illustration-blog");
    expect(illustration).toBeInTheDocument();
    expect(illustration).toHaveAttribute("aria-hidden", "true");
  });
});
