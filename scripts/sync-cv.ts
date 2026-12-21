import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { cvData, type CvContentLocale } from "../src/app/cv/cv-data";

const OUTPUT_DIR = path.join(process.cwd(), "public", "docs", "cv");

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getLabels(locale: "en" | "id") {
  return locale === "id"
    ? {
        summary: "Ringkasan Profesional",
        skills: "Keahlian Teknis & Kompetensi Utama",
        experience: "Pengalaman Kerja",
        openSource: "Open-Source Android & Proyek Pilihan",
        publications: "Publikasi Teknis",
        education: "Pendidikan & Hak Cipta",
        languages: "Bahasa",
      }
    : {
        summary: "Professional Summary",
        skills: "Core Competencies & Technical Skills",
        experience: "Professional Experience",
        openSource: "Open-Source Android & Selected Projects",
        publications: "Technical Publications",
        education: "Education & Credentials",
        languages: "Languages",
      };
}

function renderMarkdown(data: CvContentLocale, locale: "en" | "id"): string {
  const labels = getLabels(locale);

  const lines: string[] = [
    `# ${data.fullName}`,
    `**${data.roleTitle}**`,
    "",
    `${data.contact.location} | ${data.contact.email} | ${data.contact.phone}`,
    `GitHub: ${data.contact.gitHubUrl} | LinkedIn: ${data.contact.linkedInUrl} | Portfolio: ${data.contact.portfolioUrl}`,
    "",
    `## ${labels.summary}`,
    data.summary,
    "",
    `## ${labels.skills}`,
    ...data.skills.map((s) => `- **${s.category}:** ${s.skills}`),
    "",
    `## ${labels.experience}`,
  ];

  for (const exp of data.experience) {
    lines.push(`### ${exp.role} — ${exp.company}`);
    lines.push(`*${exp.period} | ${exp.location}*`);
    lines.push("");
    for (const bullet of exp.bullets) {
      lines.push(`- ${bullet}`);
    }
    lines.push("");
  }

  lines.push(`## ${labels.openSource}`);
  for (const proj of data.openSource) {
    const roleText = proj.role ? ` — ${proj.role}` : "";
    const suffix = proj.link ? ` (${proj.link})` : "";
    lines.push(`- **${proj.title}**${roleText}${suffix}: ${proj.description}`);
  }
  lines.push("");

  if (data.publications.length > 0) {
    lines.push(`## ${labels.publications}`);
    for (const pub of data.publications) {
      const suffix = pub.link ? ` (${pub.link})` : "";
      lines.push(`- **${pub.title}**${suffix}: ${pub.description}`);
    }
    lines.push("");
  }

  lines.push(`## ${labels.education}`);
  for (const edu of data.education) {
    lines.push(`### ${edu.degree} — ${edu.institution}`);
    lines.push(`*${edu.period} | ${edu.location}*`);
    for (const h of edu.highlights) {
      lines.push(`- ${h}`);
    }
    lines.push("");
  }

  lines.push(`## ${labels.languages}`);
  for (const lang of data.languages) {
    lines.push(`- **${lang.name}:** ${lang.proficiency}`);
  }
  lines.push("");

  return lines.join("\n");
}

function renderHtml(data: CvContentLocale, locale: "en" | "id"): string {
  const labels = getLabels(locale);

  const skillRows = data.skills
    .map(
      (s) => `
      <div class="skill-row">
        <span class="skill-cat">${escapeHtml(s.category)}:</span>
        <span class="skill-val">${escapeHtml(s.skills)}</span>
      </div>`
    )
    .join("\n");

  const expItems = data.experience
    .map(
      (exp) => `
      <article class="entry">
        <div class="entry-head">
          <div>
            <h3>${escapeHtml(exp.company)}</h3>
            <div class="entry-role">${escapeHtml(exp.role)}</div>
          </div>
          <div class="entry-meta">
            <div>${escapeHtml(exp.period)}</div>
            <div>${escapeHtml(exp.location)}</div>
          </div>
        </div>
        <ul>
          ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("\n          ")}
        </ul>
      </article>`
    )
    .join("\n");

  const projectItems = data.openSource
    .map(
      (proj) => `
      <article class="entry compact">
        <div class="entry-head">
          <div>
            <h3>${
              proj.link
                ? `<a href="${escapeHtml(proj.link)}">${escapeHtml(proj.title)}</a>`
                : escapeHtml(proj.title)
            }</h3>
            ${proj.role ? `<div class="entry-role">${escapeHtml(proj.role)}</div>` : ""}
          </div>
        </div>
        <p>${escapeHtml(proj.description)}</p>
      </article>`
    )
    .join("\n");

  const pubItems = data.publications
    .map(
      (pub) => `
      <article class="entry compact">
        <div class="entry-head">
          <div>
            <h3>${
              pub.link
                ? `<a href="${escapeHtml(pub.link)}">${escapeHtml(pub.title)}</a>`
                : escapeHtml(pub.title)
            }</h3>
            ${pub.role ? `<div class="entry-role">${escapeHtml(pub.role)}</div>` : ""}
          </div>
        </div>
        <p>${escapeHtml(pub.description)}</p>
      </article>`
    )
    .join("\n");

  const eduItems = data.education
    .map(
      (edu) => `
      <article class="entry compact">
        <div class="entry-head">
          <div>
            <h3>${escapeHtml(edu.institution)}</h3>
            <div class="entry-role">${escapeHtml(edu.degree)}</div>
          </div>
          <div class="entry-meta">
            <div>${escapeHtml(edu.period)}</div>
            <div>${escapeHtml(edu.location)}</div>
          </div>
        </div>
        <ul>
          ${edu.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("\n          ")}
        </ul>
      </article>`
    )
    .join("\n");

  const langItems = data.languages
    .map(
      (l) =>
        `<span><strong>${escapeHtml(l.name)}:</strong> ${escapeHtml(l.proficiency)}</span>`
    )
    .join(" &nbsp;&bull;&nbsp; ");

  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Curriculum Vitae — ${escapeHtml(data.fullName)}</title>
  <style>
    @page {
      size: A4;
      margin: 9mm 12mm;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #18181b;
      background: #f4f4f5;
      line-height: 1.32;
      font-size: 9pt;
      -webkit-font-smoothing: antialiased;
    }
    .page {
      max-width: 210mm;
      margin: 12px auto;
      background: #ffffff;
      padding: 10mm 12mm;
      box-shadow: 0 2px 14px rgba(0, 0, 0, 0.06);
    }
    header {
      border-bottom: 1.6px solid #18181b;
      padding-bottom: 7px;
      margin-bottom: 9px;
    }
    h1 {
      font-size: 18pt;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #09090b;
    }
    .subtitle {
      font-size: 10pt;
      font-weight: 600;
      color: #27272a;
      margin-top: 1px;
    }
    .contact {
      display: flex;
      flex-wrap: wrap;
      gap: 2px 10px;
      margin-top: 5px;
      font-size: 8.2pt;
      color: #3f3f46;
    }
    .contact a {
      color: #09090b;
      text-decoration: none;
      border-bottom: 0.5px solid #a1a1aa;
    }
    section {
      margin-bottom: 8px;
    }
    h2 {
      font-size: 9pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: #09090b;
      border-bottom: 1px solid #d4d4d8;
      padding-bottom: 2px;
      margin-bottom: 5px;
      break-after: avoid;
    }
    p {
      font-size: 8.5pt;
      color: #27272a;
    }
    .skill-row {
      font-size: 8.4pt;
      margin-bottom: 2px;
      line-height: 1.3;
    }
    .skill-cat {
      font-weight: 700;
      color: #09090b;
    }
    .entry {
      margin-bottom: 6px;
      break-inside: avoid;
    }
    .entry.compact {
      margin-bottom: 4px;
    }
    .entry-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 10px;
      margin-bottom: 1px;
    }
    h3 {
      font-size: 9.1pt;
      font-weight: 700;
      color: #09090b;
    }
    h3 a {
      color: #09090b;
      text-decoration: none;
      border-bottom: 0.5px solid #a1a1aa;
    }
    .entry-role {
      font-size: 8.3pt;
      font-weight: 600;
      color: #3f3f46;
    }
    .entry-meta {
      text-align: right;
      font-size: 8pt;
      color: #52525b;
      white-space: nowrap;
      flex-shrink: 0;
    }
    ul {
      padding-left: 14px;
      margin-top: 1px;
    }
    li {
      font-size: 8.3pt;
      color: #27272a;
      margin-bottom: 1px;
    }
    .languages {
      font-size: 8.5pt;
      color: #27272a;
    }
    @media print {
      body {
        background: #ffffff;
      }
      .page {
        margin: 0;
        padding: 0;
        box-shadow: none;
        max-width: none;
      }
    }
  </style>
</head>
<body>
  <main class="page">
    <header>
      <h1>${escapeHtml(data.fullName)}</h1>
      <div class="subtitle">${escapeHtml(data.roleTitle)}</div>
      <div class="contact">
        <span>${escapeHtml(data.contact.location)}</span>
        <a href="mailto:${escapeHtml(data.contact.email)}">${escapeHtml(data.contact.email)}</a>
        <a href="${escapeHtml(data.contact.phoneUrl)}">${escapeHtml(data.contact.phone)}</a>
        <a href="${escapeHtml(data.contact.linkedInUrl)}">${escapeHtml(data.contact.linkedIn)}</a>
        <a href="${escapeHtml(data.contact.gitHubUrl)}">${escapeHtml(data.contact.gitHub)}</a>
        <a href="${escapeHtml(data.contact.portfolioUrl)}">${escapeHtml(data.contact.portfolio)}</a>
      </div>
    </header>

    <section>
      <h2>${escapeHtml(labels.summary)}</h2>
      <p>${escapeHtml(data.summary)}</p>
    </section>

    <section>
      <h2>${escapeHtml(labels.skills)}</h2>
      ${skillRows}
    </section>

    <section>
      <h2>${escapeHtml(labels.experience)}</h2>
      ${expItems}
    </section>

    <section>
      <h2>${escapeHtml(labels.openSource)}</h2>
      ${projectItems}
    </section>

    ${
      data.publications.length > 0
        ? `<section>
      <h2>${escapeHtml(labels.publications)}</h2>
      ${pubItems}
    </section>`
        : ""
    }

    <section>
      <h2>${escapeHtml(labels.education)}</h2>
      ${eduItems}
    </section>

    <section>
      <h2>${escapeHtml(labels.languages)}</h2>
      <div class="languages">${langItems}</div>
    </section>
  </main>
</body>
</html>
`;
}

function resolveChromePath(): string | null {
  const candidates =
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
  return null;
}

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
const chromePath = resolveChromePath();

for (const locale of ["en", "id"] as const) {
  const mdPath = path.join(OUTPUT_DIR, `cv-muhammad-faisal-amir-${locale}.md`);
  const htmlPath = path.join(OUTPUT_DIR, `cv-muhammad-faisal-amir-${locale}.html`);
  const pdfPath = path.join(OUTPUT_DIR, `cv-muhammad-faisal-amir-${locale}.pdf`);

  fs.writeFileSync(mdPath, renderMarkdown(cvData[locale], locale), "utf-8");
  console.log(`Synced ${path.relative(process.cwd(), mdPath)}`);

  fs.writeFileSync(htmlPath, renderHtml(cvData[locale], locale), "utf-8");
  console.log(`Synced ${path.relative(process.cwd(), htmlPath)}`);

  if (chromePath) {
    execFileSync(
      chromePath,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        ...(process.platform === "linux" ? ["--no-sandbox", "--disable-dev-shm-usage"] : []),
        `--print-to-pdf=${pdfPath}`,
        pathToFileURL(htmlPath).href,
      ],
      { stdio: "ignore" }
    );
    const sizeKb = (fs.statSync(pdfPath).size / 1024).toFixed(1);
    console.log(`Generated ${path.relative(process.cwd(), pdfPath)} (${sizeKb}KB)`);
  } else {
    console.warn(`WARN: Chrome not found; skipped PDF export for ${locale}.`);
  }
}
