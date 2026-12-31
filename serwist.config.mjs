import { serwist } from "@serwist/next/config";

// Runs after `next build` via `serwist build`, independent of the bundler (Turbopack).
export default serwist.withNextConfig((nextConfig) => ({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  globPatterns: [
    `${nextConfig.distDir}/static/**/*.{js,css,woff2,ico,png,avif,jpg,jpeg,gif,svg,webp,json}`,
    "public/**/*",
  ],
  // @serwist/next rewrites public/*.html to a non-existent /public/* URL, which would break install.
  globIgnores: ["public/**/*.html"],
  // HTML stays network-first. Precaching it would also list /cms, which the GitHub Pages
  // export removes, and a single 404 in the precache list makes the worker fail to install.
  precachePrerendered: false,
}));
