import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PwaProvider } from "./pwa-provider";

const { serwistProvider } = vi.hoisted(() => ({ serwistProvider: vi.fn() }));

vi.mock("@serwist/next/react", () => ({
  SerwistProvider: (props: { children: ReactNode }) => {
    serwistProvider(props);
    return props.children;
  },
}));

describe("PwaProvider", () => {
  beforeEach(() => {
    serwistProvider.mockClear();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("renders children and registers /sw.js in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    render(<PwaProvider>content</PwaProvider>);

    expect(screen.getByText("content")).toBeInTheDocument();
    expect(serwistProvider).toHaveBeenCalledWith(
      expect.objectContaining({ swUrl: "/sw.js", disable: false })
    );
  });

  it("disables the service worker in development", () => {
    vi.stubEnv("NODE_ENV", "development");
    render(<PwaProvider>content</PwaProvider>);

    expect(serwistProvider).toHaveBeenCalledWith(expect.objectContaining({ disable: true }));
  });
});
