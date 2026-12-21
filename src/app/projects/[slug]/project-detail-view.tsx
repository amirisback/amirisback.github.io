"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/lib/dictionaries";
import { setLocaleAction } from "@/lib/i18n-actions";
import {
  getProjectDescription,
  getProjectSlug,
  type ProjectItem,
} from "@/lib/projects";
import { ProjectThumbnail } from "@/app/_components/project-thumbnail";

interface ProjectDetailViewProps {
  project: ProjectItem;
  relatedProjects: ProjectItem[];
  initialLocale: Locale;
  dictionaries: Record<Locale, Dictionary>;
}

export function ProjectDetailView({
  project,
  relatedProjects,
  initialLocale,
  dictionaries,
}: ProjectDetailViewProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [, startTransition] = useTransition();

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const dict = dictionaries[locale];
  const detailDict = dict.portfolio.detail || {
    backToProjects: "Back to Portfolio",
    overview: "Project Overview",
    techStack: "Tech Stack & Tags",
    category: "Category",
    links: "Project Links",
    visitLive: "Open Live Demo",
    viewSource: "View Source Code",
    relatedProjects: "Related Projects",
  };

  const description = getProjectDescription(project, locale);

  const handleLocaleSwitch = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    setLocale(nextLocale);
    startTransition(async () => {
      try {
        await setLocaleAction(nextLocale);
      } catch {
        // Safe fallback when cookies are unavailable
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans antialiased">
      {/* Top Action Bar */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200/70 dark:border-zinc-800/70">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <Link
            href="/#service"
            className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-200 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
          >
            <i className="fas fa-arrow-left text-xs" aria-hidden="true" />
            <span>{detailDict.backToProjects}</span>
          </Link>

          <div
            className="inline-flex items-center gap-1 border border-zinc-200 dark:border-zinc-800 rounded-lg p-0.5 bg-zinc-50 dark:bg-zinc-900"
            role="group"
            aria-label={dict.nav.language}
          >
            <button
              type="button"
              onClick={() => handleLocaleSwitch("id")}
              aria-pressed={locale === "id"}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                locale === "id"
                  ? "bg-gradient-to-r from-cyan-500 to-indigo-500 text-white"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => handleLocaleSwitch("en")}
              aria-pressed={locale === "en"}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                locale === "en"
                  ? "bg-gradient-to-r from-cyan-500 to-indigo-500 text-white"
                  : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 sm:py-16">
        <article className="space-y-10">
          {/* Header Block */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center justify-center w-11 h-11 rounded-2xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                <i className={`${project.icon} text-lg`} aria-hidden="true" />
              </span>
              {project.badge && (
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                  {project.badge}
                </span>
              )}
              {project.featured && (
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  {dict.portfolio.flagshipBadge || "Featured"}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
              {project.title}
            </h1>
          </div>

          {/* Visual Preview */}
          <ProjectThumbnail
            title={project.title}
            thumbnail={project.thumbnail}
            icon={project.icon}
            badge={project.badge}
            url={project.url}
            variant="featured"
          />

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <section className="lg:col-span-2 p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800/80 space-y-4">
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                {detailDict.overview}
              </h2>
              <p className="text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {description}
              </p>

              {project.tags && project.tags.length > 0 && (
                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
                    {detailDict.techStack}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Sidebar Links */}
            <aside className="p-6 rounded-2xl bg-white dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800/80 space-y-5 h-fit">
              {project.badge && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
                    {detailDict.category}
                  </div>
                  <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                    {project.badge}
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {detailDict.links}
                </div>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white shadow-sm transition-all"
                  >
                    <span>{detailDict.visitLive}</span>
                    <i className="fas fa-external-link-alt text-xs" aria-hidden="true" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 hover:border-cyan-500 transition-colors"
                  >
                    <i className="fab fa-github text-base" aria-hidden="true" />
                    <span>{detailDict.viewSource}</span>
                  </a>
                )}
              </div>
            </aside>
          </div>
        </article>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="mt-16 pt-12 border-t border-zinc-200/70 dark:border-zinc-800/70">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
              {detailDict.relatedProjects}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((item) => {
                const slug = getProjectSlug(item.title);
                return (
                  <Link
                    key={slug}
                    href={`/projects/${slug}`}
                    className="group p-5 rounded-2xl bg-white dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800/80 hover:border-cyan-500/50 transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400">
                        <i className={`${item.icon} text-sm`} aria-hidden="true" />
                        <span className="text-xs font-semibold uppercase tracking-wider">
                          {item.badge || "Project"}
                        </span>
                      </div>
                      <h3 className="font-bold text-zinc-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">
                        {getProjectDescription(item, locale)}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                      <span>{dict.portfolio.viewProject}</span>
                      <i className="fas fa-arrow-right text-[10px]" aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
