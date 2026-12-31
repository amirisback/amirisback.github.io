# Muhammad Faisal Amir — Personal Portfolio

Personal portfolio, curriculum vitae, and local content dashboard built with **Next.js 16 (App Router)**, **React 19**, **TypeScript 6**, **Tailwind CSS v4**, and **Serwist PWA**.

Live site: [https://amirisback.github.io](https://amirisback.github.io)

## Features

- **Bilingual (ID / EN)** without route prefixes, working on both dynamic server and static GitHub Pages export.
- **Dark / Light Mode** with anti-FOUC initialization script.
- **Interactive Portfolio Showcase** with 51+ web and mobile projects, local `.webp` thumbnails, and automated monthly screenshot updates via GitHub Actions.
- **Printable CV Page** (`/cv`) with downloadable EN/ID PDF documents.
- **Local CMS Dashboard** (`/cms`) for editing `data/content.json` during development.
- **SEO & PWA**: Open Graph banner, Person/WebSite JSON-LD, sitemap, robots.txt, PNG & SVG app icons, and Serwist service worker.

## Scripts

```bash
bun run dev                 # Start development server (Turbopack)
bun run build               # Build production bundle (Turbopack) + service worker
bun run lint                # Run ESLint
bun run test                # Run Vitest unit tests
bun run test:cov            # Run Vitest with coverage report
bun run update:screenshots  # Refresh local project screenshots in public/img/projects/
bun run deploy:gh-pages     # Build static export and deploy to gh-pages branch
```

## Project Conventions

See [GUIDELINE.md](./GUIDELINE.md) for architecture, environment variables, styling, testing, and deployment guidelines.
