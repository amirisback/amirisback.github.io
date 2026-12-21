import { NextResponse } from "next/server";
import { readContent, writeContent, type PortfolioData } from "@/lib/content";

const REQUIRED_SECTIONS: Array<keyof PortfolioData> = [
  "meta",
  "navbar",
  "hero",
  "about",
  "services",
  "experience",
  "blog",
  "footer",
];

function isValidPortfolioPayload(value: unknown): value is PortfolioData {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return REQUIRED_SECTIONS.every(
    (section) => record[section] !== null && typeof record[section] === "object"
  );
}

export async function GET() {
  try {
    const data = await readContent();
    return NextResponse.json(data);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { error: "Failed to read content: " + message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const adminToken = process.env.CMS_ADMIN_TOKEN;
    if (process.env.NODE_ENV === "production" || adminToken) {
      const provided = request.headers.get("x-cms-token");
      if (!adminToken || provided !== adminToken) {
        return NextResponse.json(
          { error: "Unauthorized: valid x-cms-token header is required." },
          { status: 401 }
        );
      }
    }

    const body: unknown = await request.json();
    if (!isValidPortfolioPayload(body)) {
      return NextResponse.json(
        { error: "Invalid payload: missing required portfolio sections." },
        { status: 400 }
      );
    }

    await writeContent(body);
    return NextResponse.json({ success: true, message: "Content saved!" });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { error: "Failed to write content: " + message },
      { status: 400 }
    );
  }
}
