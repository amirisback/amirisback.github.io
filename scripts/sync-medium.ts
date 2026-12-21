import fs from "node:fs";
import path from "node:path";

interface BlogPost {
  image: string;
  title: string;
  author: string;
  category: string;
  date: string;
  comments?: number;
  excerpt: string;
  url: string;
  delay: string;
}

const FEED_URL = process.env.MEDIUM_FEED_URL || "https://medium.com/feed/@faisalamircs";
const MAX_POSTS = Number(process.env.MAX_BLOG_POSTS || 4);
const CONTENT_PATH = path.join(process.cwd(), "data", "content.json");

function extractTag(block: string, tag: string): string {
  const cdataRe = new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`, "i");
  const cdataMatch = block.match(cdataRe);
  if (cdataMatch) return cdataMatch[1].trim();

  const plainRe = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i");
  const plainMatch = block.match(plainRe);
  return plainMatch ? plainMatch[1].trim() : "";
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function formatDate(rawDate: string): string {
  const d = new Date(rawDate);
  if (Number.isNaN(d.getTime())) return rawDate;
  const day = String(d.getUTCDate()).padStart(2, "0");
  const month = d.toLocaleString("en-US", { month: "short", timeZone: "UTC" });
  const year = d.getUTCFullYear();
  return `${day}-${month}-${year}`;
}

function extractFirstImage(html: string, fallback: string): string {
  const imgMatch = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (imgMatch && imgMatch[1].startsWith("https://")) {
    return imgMatch[1];
  }
  return fallback;
}

async function main(): Promise<void> {
  console.log(`Fetching Medium RSS feed: ${FEED_URL}`);
  let xml = "";

  try {
    const res = await fetch(FEED_URL, {
      headers: { "User-Agent": "amirisback-portfolio-sync/1.0" },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    xml = await res.text();
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.warn(`WARN: Could not fetch Medium RSS (${message}). Keeping existing blog posts.`);
    return;
  }

  const rawItems = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];
  if (rawItems.length === 0) {
    console.warn("WARN: No items found in Medium RSS feed. Keeping existing blog posts.");
    return;
  }

  const rawContent = fs.readFileSync(CONTENT_PATH, "utf-8");
  const content = JSON.parse(rawContent) as { blog: { posts: BlogPost[] } };
  const fallbackImage = content.blog.posts[0]?.image || "/og-image.png";

  const posts: BlogPost[] = rawItems.slice(0, MAX_POSTS).map((item, idx) => {
    const title = extractTag(item, "title");
    const author = extractTag(item, "dc:creator") || "Faisal Amir";
    const category = extractTag(item, "category") || "Software Engineering";
    const pubDate = extractTag(item, "pubDate");
    const url = extractTag(item, "link").split("?")[0];
    const encoded = extractTag(item, "content:encoded") || extractTag(item, "description");
    const plain = stripHtml(encoded);
    const excerpt = plain.length > 160 ? `${plain.slice(0, 157)}...` : plain;

    return {
      image: extractFirstImage(encoded, fallbackImage),
      title,
      author,
      category,
      date: formatDate(pubDate),
      excerpt,
      url,
      delay: `${(0.1 + idx * 0.15).toFixed(2)}s`,
    };
  });

  content.blog.posts = posts;
  fs.writeFileSync(CONTENT_PATH, `${JSON.stringify(content, null, 2)}\n`, "utf-8");
  console.log(`Updated data/content.json with ${posts.length} Medium post(s).`);
}

await main();
