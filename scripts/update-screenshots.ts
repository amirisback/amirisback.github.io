import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

interface ServiceItem {
  title: string;
  url?: string;
  thumbnail?: string;
}

interface ContentFile {
  services: {
    items: ServiceItem[];
  };
}

interface CaptureTarget {
  title: string;
  url: string;
  slug: string;
  outputPath: string;
}

interface DevToolsTarget {
  type?: string;
  webSocketDebuggerUrl?: string;
}

interface CdpMessage {
  id?: number;
  method?: string;
  params?: Record<string, unknown>;
  result?: Record<string, unknown>;
  error?: { message: string };
}

interface CdpClient {
  send(method: string, params?: Record<string, unknown>): Promise<Record<string, unknown>>;
  on(method: string, fn: (params: Record<string, unknown>) => void): void;
  off(method: string, fn: (params: Record<string, unknown>) => void): void;
  close(): void;
}

const LOCAL_THUMB_PREFIX = "/img/projects/";
const CDP_PORT = Number(process.env.CDP_PORT || 9237);
const VIEWPORT_WIDTH = 1280;
const VIEWPORT_HEIGHT = 720;
const OUTPUT_WIDTH = 800;
const OUTPUT_HEIGHT = 450;
const WEBP_QUALITY = "82";
const PAGE_LOAD_TIMEOUT_MS = 15000;
const SETTLE_DELAY_MS = 2500;

function resolveChromePath(): string {
  const envPath = process.env.CHROME_PATH?.trim();
  if (envPath && fs.existsSync(envPath)) {
    return envPath;
  }

  const candidates: string[] =
    process.platform === "win32"
      ? [
          "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
          "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
          "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
          "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
        ]
      : process.platform === "darwin"
        ? [
            "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
            "/Applications/Chromium.app/Contents/MacOS/Chromium",
          ]
        : [
            "/usr/bin/google-chrome",
            "/usr/bin/google-chrome-stable",
            "/usr/bin/chromium",
            "/usr/bin/chromium-browser",
          ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  throw new Error(
    "Chrome/Chromium executable not found. Set CHROME_PATH environment variable."
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForDevTools(port: number): Promise<DevToolsTarget[]> {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        return (await res.json()) as DevToolsTarget[];
      }
    } catch {
      // Browser not ready yet
    }
    await sleep(250);
  }
  throw new Error(`Timed out waiting for Chrome DevTools on port ${port}`);
}

function createCdpClient(wsUrl: string): Promise<CdpClient> {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map<
      number,
      {
        resolve: (value: Record<string, unknown>) => void;
        reject: (reason: Error) => void;
      }
    >();
    const listeners = new Map<string, Array<(params: Record<string, unknown>) => void>>();

    ws.addEventListener("open", () => {
      resolve({
        send(method: string, params: Record<string, unknown> = {}) {
          const id = nextId++;
          return new Promise((res, rej) => {
            pending.set(id, { resolve: res, reject: rej });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        on(method: string, fn: (params: Record<string, unknown>) => void) {
          const list = listeners.get(method) ?? [];
          list.push(fn);
          listeners.set(method, list);
        },
        off(method: string, fn: (params: Record<string, unknown>) => void) {
          const list = listeners.get(method);
          if (!list) return;
          listeners.set(
            method,
            list.filter((item) => item !== fn)
          );
        },
        close() {
          ws.close();
        },
      });
    });

    ws.addEventListener("message", (event) => {
      const raw = typeof event.data === "string" ? event.data : String(event.data);
      const msg = JSON.parse(raw) as CdpMessage;

      if (msg.id !== undefined && pending.has(msg.id)) {
        const entry = pending.get(msg.id);
        pending.delete(msg.id);
        if (!entry) return;
        if (msg.error) {
          entry.reject(new Error(msg.error.message));
        } else {
          entry.resolve(msg.result ?? {});
        }
      } else if (msg.method && listeners.has(msg.method)) {
        const list = listeners.get(msg.method) ?? [];
        for (const fn of list) {
          fn(msg.params ?? {});
        }
      }
    });

    ws.addEventListener("error", () => {
      reject(new Error(`WebSocket connection failed for ${wsUrl}`));
    });
  });
}

function loadTargets(contentPath: string, publicDir: string, filterSlugs: string[]): CaptureTarget[] {
  const raw = fs.readFileSync(contentPath, "utf8");
  const content = JSON.parse(raw) as ContentFile;

  const targets: CaptureTarget[] = [];
  for (const item of content.services.items) {
    if (!item.url || !item.thumbnail || !item.thumbnail.startsWith(LOCAL_THUMB_PREFIX)) {
      continue;
    }

    const fileName = path.posix.basename(item.thumbnail);
    const slug = fileName.replace(/\.webp$/i, "");
    if (filterSlugs.length > 0 && !filterSlugs.includes(slug)) {
      continue;
    }

    targets.push({
      title: item.title,
      url: item.url,
      slug,
      outputPath: path.join(publicDir, item.thumbnail.replace(/^\//, "")),
    });
  }

  return targets;
}

async function main(): Promise<void> {
  const rootDir = process.cwd();
  const contentPath = path.join(rootDir, "data", "content.json");
  const publicDir = path.join(rootDir, "public");
  const filterSlugs = process.argv.slice(2).filter(Boolean);

  const targets = loadTargets(contentPath, publicDir, filterSlugs);
  if (targets.length === 0) {
    console.log("No matching local screenshot targets found in data/content.json.");
    return;
  }

  const chromePath = resolveChromePath();
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-shots-"));
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "chrome-cdp-"));

  const chromeArgs = [
    "--headless=new",
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${userDataDir}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-gpu",
    "--hide-scrollbars",
    `--window-size=${VIEWPORT_WIDTH},${VIEWPORT_HEIGHT}`,
    ...(process.platform === "linux" ? ["--no-sandbox", "--disable-dev-shm-usage"] : []),
    "about:blank",
  ];

  console.log(`Using browser: ${chromePath}`);
  console.log(`Capturing ${targets.length} project screenshot(s)...`);

  const chrome = spawn(chromePath, chromeArgs, { stdio: "ignore" });
  const failed: Array<{ slug: string; error: string }> = [];
  let succeeded = 0;

  try {
    const targetList = await waitForDevTools(CDP_PORT);
    const pageTarget =
      targetList.find((t) => t.type === "page" && t.webSocketDebuggerUrl) ??
      targetList.find((t) => Boolean(t.webSocketDebuggerUrl));

    if (!pageTarget?.webSocketDebuggerUrl) {
      throw new Error("No debuggable Chrome page target found.");
    }

    const cdp = await createCdpClient(pageTarget.webSocketDebuggerUrl);

    try {
      await cdp.send("Page.enable");
      await cdp.send("Network.enable");
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: VIEWPORT_WIDTH,
        height: VIEWPORT_HEIGHT,
        deviceScaleFactor: 1,
        mobile: false,
      });

      for (const target of targets) {
        const startedAt = Date.now();
        const tmpPng = path.join(tmpDir, `${target.slug}.png`);
        const tmpWebp = path.join(tmpDir, `${target.slug}.webp`);

        const loadPromise = new Promise<"load" | "timeout">((resolve) => {
          const timer = setTimeout(() => {
            cdp.off("Page.loadEventFired", onLoad);
            resolve("timeout");
          }, PAGE_LOAD_TIMEOUT_MS);

          const onLoad = (): void => {
            clearTimeout(timer);
            cdp.off("Page.loadEventFired", onLoad);
            resolve("load");
          };

          cdp.on("Page.loadEventFired", onLoad);
        });

        try {
          await cdp.send("Page.navigate", { url: target.url });
          const loadState = await loadPromise;
          await sleep(SETTLE_DELAY_MS);

          const screenshotResult = await cdp.send("Page.captureScreenshot", {
            format: "png",
            captureBeyondViewport: false,
          });

          const base64Data = screenshotResult.data;
          if (typeof base64Data !== "string" || base64Data.length === 0) {
            throw new Error("Empty screenshot payload returned by CDP.");
          }

          fs.writeFileSync(tmpPng, Buffer.from(base64Data, "base64"));

          execFileSync(
            "ffmpeg",
            [
              "-y",
              "-i",
              tmpPng,
              "-vf",
              `scale=${OUTPUT_WIDTH}:${OUTPUT_HEIGHT}`,
              "-c:v",
              "libwebp",
              "-quality",
              WEBP_QUALITY,
              tmpWebp,
            ],
            { stdio: "ignore" }
          );

          fs.mkdirSync(path.dirname(target.outputPath), { recursive: true });
          fs.copyFileSync(tmpWebp, target.outputPath);

          const sizeKb = (fs.statSync(target.outputPath).size / 1024).toFixed(1);
          console.log(`OK ${target.slug} (${loadState}, ${sizeKb}KB, ${Date.now() - startedAt}ms)`);
          succeeded++;
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          failed.push({ slug: target.slug, error: message });
          console.error(`ERR ${target.slug}: ${message}`);
        }
      }
    } finally {
      cdp.close();
    }
  } finally {
    chrome.kill();
    await new Promise<void>((resolve) => {
      if (chrome.exitCode !== null) {
        resolve();
        return;
      }
      const timer = setTimeout(resolve, 3000);
      chrome.once("exit", () => {
        clearTimeout(timer);
        resolve();
      });
    });

    for (const dir of [tmpDir, userDataDir]) {
      try {
        fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
      } catch {
        // Best-effort cleanup for OS temp directories
      }
    }
  }

  console.log(`\nSummary: ${succeeded}/${targets.length} succeeded, ${failed.length} failed.`);
  if (failed.length > 0) {
    console.error("Failed targets:");
    for (const item of failed) {
      console.error(`- ${item.slug}: ${item.error}`);
    }
  }
  if (succeeded === 0) {
    process.exitCode = 1;
  }
}

await main();
