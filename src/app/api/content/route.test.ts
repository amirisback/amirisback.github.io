import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { GET, POST } from "./route";
import { readContent, writeContent, type PortfolioData } from "@/lib/content";

vi.mock("@/lib/content", () => ({
  readContent: vi.fn(),
  writeContent: vi.fn(),
}));

const validPayload = {
  meta: { title: "Amir", keywords: "k", description: "d", favicon: "f" },
  navbar: { brand: "Profile", links: [] },
  hero: { greeting: "Hi", name: "Amir", typedTexts: [], heroImage: "img", buttons: [] },
  about: { sectionLabel: "About", sectionTitle: "Info", image: "img", description: "desc" },
  services: { sectionLabel: "Work", sectionTitle: "Projects", items: [] },
  experience: { sectionLabel: "Resume", sectionTitle: "Exp", items: [] },
  blog: { sectionLabel: "Blog", sectionTitle: "Posts", posts: [] },
  footer: { name: "Amir", address: "ID", phone: "123", email: "a@b.com", copyright: "2026", socials: [] },
};

describe("Content Route Handler", () => {
  const originalAdminToken = process.env.CMS_ADMIN_TOKEN;

  beforeEach(() => {
    vi.clearAllMocks();
    delete process.env.CMS_ADMIN_TOKEN;
  });

  afterEach(() => {
    if (originalAdminToken === undefined) {
      delete process.env.CMS_ADMIN_TOKEN;
    } else {
      process.env.CMS_ADMIN_TOKEN = originalAdminToken;
    }
  });

  describe("GET", () => {
    it("should return 200 with content data on success", async () => {
      const mockData = { test: "data" };
      vi.mocked(readContent).mockResolvedValue(mockData as unknown as PortfolioData);

      const response = await GET();
      const body = await response.json();

      expect(response.status).toBe(200);
      expect(body).toEqual(mockData);
      expect(readContent).toHaveBeenCalled();
    });

    it("should return 500 when reading content fails", async () => {
      vi.mocked(readContent).mockRejectedValue(new Error("Disk error"));

      const response = await GET();
      const body = await response.json();

      expect(response.status).toBe(500);
      expect(body.error).toBe("Failed to read content: Disk error");
    });
  });

  describe("POST", () => {
    it("should write valid portfolio content and return 200", async () => {
      const request = new Request("http://localhost/api/content", {
        method: "POST",
        body: JSON.stringify(validPayload),
      });

      vi.mocked(writeContent).mockResolvedValue();

      const response = await POST(request);
      const body = await response.json();

      expect(response.status).toBe(200);
      expect(body.success).toBe(true);
      expect(body.message).toBe("Content saved!");
      expect(writeContent).toHaveBeenCalledWith(validPayload);
    });

    it("should reject payload missing required sections with 400", async () => {
      const request = new Request("http://localhost/api/content", {
        method: "POST",
        body: JSON.stringify({ brand: "Incomplete" }),
      });

      const response = await POST(request);
      const body = await response.json();

      expect(response.status).toBe(400);
      expect(body.error).toContain("Invalid payload");
      expect(writeContent).not.toHaveBeenCalled();
    });

    it("should reject unauthorized request with 401 when CMS_ADMIN_TOKEN is set", async () => {
      process.env.CMS_ADMIN_TOKEN = "secret-token";
      const request = new Request("http://localhost/api/content", {
        method: "POST",
        body: JSON.stringify(validPayload),
      });

      const response = await POST(request);
      expect(response.status).toBe(401);
      expect(writeContent).not.toHaveBeenCalled();
    });

    it("should allow authorized request when valid x-cms-token header is provided", async () => {
      process.env.CMS_ADMIN_TOKEN = "secret-token";
      const request = new Request("http://localhost/api/content", {
        method: "POST",
        headers: { "x-cms-token": "secret-token" },
        body: JSON.stringify(validPayload),
      });

      vi.mocked(writeContent).mockResolvedValue();
      const response = await POST(request);
      expect(response.status).toBe(200);
      expect(writeContent).toHaveBeenCalledWith(validPayload);
    });

    it("should return 400 when writing invalid JSON fails", async () => {
      const request = new Request("http://localhost/api/content", {
        method: "POST",
        body: "invalid-json",
      });

      const response = await POST(request);
      const body = await response.json();

      expect(response.status).toBe(400);
      expect(body.error).toBeDefined();
    });
  });
});
