import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import NotFound from "./not-found";
import ErrorPage from "./error";
import GlobalError from "./global-error";

vi.mock("@/lib/i18n-server", () => ({
  getCurrentDictionary: async () => ({
    locale: "id",
    dict: {
      error: {
        notFound: "Halaman tidak ditemukan",
        notFoundDescription: "Maaf, halaman yang Anda cari tidak ada.",
        goHome: "Kembali ke Beranda",
      },
      nav: {
        cv: "CV",
      },
    },
  }),
}));

describe("Error & Not Found Boundaries", () => {
  it("renders NotFound with localized copy and home link", async () => {
    const el = await NotFound();
    render(el);

    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.getByText("Halaman tidak ditemukan")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Kembali ke Beranda/i })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: /CV/i })).toHaveAttribute("href", "/cv");
  });

  it("renders ErrorPage and invokes retry callback", () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const retry = vi.fn();
    render(<ErrorPage error={new Error("Boom")} retry={retry} />);

    expect(screen.getByText("Boom")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Try Again/i }));
    expect(retry).toHaveBeenCalledTimes(1);
    consoleSpy.mockRestore();
  });

  it("renders GlobalError fallback and invokes retry callback", () => {
    const retry = vi.fn();
    render(<GlobalError error="fatal" retry={retry} />);

    expect(screen.getByText("Application Error")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Retry/i }));
    expect(retry).toHaveBeenCalledTimes(1);
  });
});
