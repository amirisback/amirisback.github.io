"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ScrollReveal } from "./scroll-reveal";
import { ProjectThumbnail } from "./project-thumbnail";
import { TiltCard3D } from "./tilt-card-3d";
import { ProjectsIllustration } from "./menu-illustrations";
import {
  filterProjects,
  getProjectCategories,
  getProjectDescription,
  getProjectSlug,
  type ProjectCategoryId,
} from "@/lib/projects";

export interface ProjectItem {
  icon: string;
  title: string;
  description: string;
  description_id?: string;
  delay: string;
  url?: string;
  githubUrl?: string;
  thumbnail?: string;
  badge?: string;
  featured?: boolean;
  tags?: string[];
}

export interface ProjectsProps {
  data: {
    items: ProjectItem[];
  };
  dict: {
    portfolio: {
      sectionLabel: string;
      sectionTitle: string;
      viewProject: string;
      flagshipBadge?: string;
      flagshipSubtitle?: string;
      allProjectsTitle?: string;
      allProjectsSubtitle?: string;
      catalogLabel?: string;
      liveDemo?: string;
      visitApp?: string;
      viewDetails?: string;
      searchPlaceholder?: string;
      clearSearch?: string;
      filterEmpty?: string;
      resetFilters?: string;
      showMore?: string;
      showLess?: string;
      showingCount?: string;
      remainingLabel?: string;
      categories?: Partial<Record<ProjectCategoryId, string>>;
    };
  };
  currentLang?: string;
  defaultCategory?: ProjectCategoryId;
}

const INITIAL_REGULAR_LIMIT = 12;

const DEFAULT_CATEGORY_LABELS: Record<ProjectCategoryId, string> = {
  all: "All",
  featured: "Featured",
  "web-apps": "Web Apps",
  templates: "Templates",
  ecommerce: "E-Commerce",
  catalog: "Catalog",
  android: "Android",
  ai: "AI & ML",
  opensource: "Open Source",
};

export function Projects({ data, dict, currentLang, defaultCategory = "all" }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategoryId>(defaultCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllRegular, setShowAllRegular] = useState(false);

  const categories = useMemo(() => getProjectCategories(data.items), [data.items]);

  const isFiltering = selectedCategory !== "all" || searchQuery.trim().length > 0;

  const filteredItems = useMemo(
    () =>
      filterProjects(data.items, {
        category: selectedCategory,
        query: searchQuery,
        lang: currentLang,
      }),
    [data.items, selectedCategory, searchQuery, currentLang]
  );

  const featuredItems = useMemo(
    () => (selectedCategory === "featured" ? filteredItems : filteredItems.filter((item) => item.featured === true)),
    [filteredItems, selectedCategory]
  );

  const regularItems = useMemo(
    () => (selectedCategory === "featured" ? [] : filteredItems.filter((item) => !item.featured)),
    [filteredItems, selectedCategory]
  );

  const hasFeatured = featuredItems.length > 0;
  const visibleRegularItems =
    isFiltering || showAllRegular ? regularItems : regularItems.slice(0, INITIAL_REGULAR_LIMIT);
  const hiddenRegularCount = Math.max(0, regularItems.length - visibleRegularItems.length);
  const totalShown = featuredItems.length + visibleRegularItems.length;

  const categoryLabels = {
    ...DEFAULT_CATEGORY_LABELS,
    ...(dict.portfolio.categories || {}),
  };

  const showingText = (dict.portfolio.showingCount || "Showing {shown} of {total} projects")
    .replace("{shown}", String(totalShown))
    .replace("{total}", String(filteredItems.length));

  const handleResetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
  };

  // Render a single project card without nested anchors
  const renderCard = (item: ProjectItem, isFeatured: boolean = false) => {
    const slug = getProjectSlug(item.title);
    const detailHref = `/projects/${slug}`;
    const hasSplitLinks = Boolean(item.githubUrl && item.url);
    const description = getProjectDescription(item, currentLang);

    const topBody = (
      <>
        {/* Top header row for featured items */}
        {isFeatured && (
          <div className="flex items-center justify-between gap-3 mb-4 [transform:translateZ(26px)]">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 shrink-0 shadow-2xs">
                <i className={`${item.icon} text-base`} aria-hidden="true" />
              </div>
              {item.badge && (
                <span className="text-2xs sm:text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                  {item.badge}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-2xs font-semibold text-emerald-600 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              <span>
                {item.url?.includes("github.com")
                  ? "GitHub"
                  : item.url?.includes("play.google.com")
                    ? "Play Store"
                    : dict.portfolio.liveDemo || "Live Demo"}
              </span>
            </div>
          </div>
        )}

        {/* Thumbnail / Mockup Preview */}
        <div className={isFeatured ? "[transform:translateZ(22px)]" : "[transform:translateZ(18px)]"}>
          <ProjectThumbnail
            title={item.title}
            thumbnail={item.thumbnail}
            icon={item.icon}
            badge={isFeatured ? undefined : item.badge}
            url={item.url}
            variant={isFeatured ? "featured" : "standard"}
          />
        </div>

        {/* Title & Description */}
        <div className={`space-y-2.5 ${isFeatured ? "[transform:translateZ(30px)]" : "[transform:translateZ(25px)]"}`}>
          <div className="flex items-center gap-2.5">
            {!isFeatured && (
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 shrink-0 shadow-sm">
                <i className={`${item.icon} text-sm`} aria-hidden="true" />
              </div>
            )}
            <h3
              className={`font-bold tracking-tight text-zinc-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors duration-300 ${
                isFeatured ? "text-xl sm:text-2xl" : "text-lg line-clamp-1"
              }`}
            >
              {item.title}
            </h3>
          </div>

          <p
            className={`text-zinc-600 dark:text-zinc-300 leading-relaxed ${
              isFeatured ? "text-sm sm:text-base line-clamp-3" : "text-xs sm:text-sm dark:text-zinc-400 line-clamp-3"
            }`}
          >
            {description}
          </p>

          {/* Tech Stack Chips for Featured Items */}
          {isFeatured && item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2 [transform:translateZ(28px)]">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-0.5 rounded-lg font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700/60 shadow-2xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </>
    );

    return (
      <TiltCard3D
        maxTilt={isFeatured ? 8 : 10}
        scale={isFeatured ? 1.02 : 1.03}
        perspective={isFeatured ? 1200 : 1000}
        glare={true}
        glareMaxOpacity={isFeatured ? 0.16 : 0.18}
        prismatic={true}
        className={`h-full ${isFeatured ? "rounded-3xl" : "rounded-2xl"}`}
        data-testid="project-card-tilt"
      >
        <div
          className={`relative h-full flex flex-col justify-between transition-all duration-300 group [transform-style:preserve-3d] ${
            isFeatured
              ? "p-6 sm:p-8 bg-white/95 dark:bg-zinc-900/80 backdrop-blur-md border border-zinc-200/90 dark:border-zinc-800/90 rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-cyan-500/10 dark:hover:shadow-cyan-500/5 hover:border-cyan-500/50 dark:hover:border-cyan-400/40"
              : "p-6 bg-white/90 dark:bg-zinc-900/60 backdrop-blur-xs border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl shadow-xs hover:shadow-2xl hover:shadow-cyan-500/10 dark:hover:shadow-cyan-500/5 hover:border-cyan-500/40 dark:hover:border-cyan-400/30"
          }`}
        >
          <Link
            href={detailHref}
            className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            {topBody}
          </Link>

          {/* Project Link Actions */}
          <div
            className={`pt-5 mt-5 border-t border-zinc-100 dark:border-zinc-800/70 flex flex-wrap items-center justify-between gap-3 font-semibold ${
              isFeatured ? "[transform:translateZ(34px)]" : "[transform:translateZ(15px)]"
            }`}
          >
            {hasSplitLinks && item.url && item.githubUrl ? (
              <>
                <div className="flex items-center gap-4">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-cyan-600 dark:text-cyan-400 hover:gap-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
                  >
                    <span>{dict.portfolio.liveDemo || dict.portfolio.viewProject}</span>
                    <i className="fas fa-external-link-alt text-[10px]" aria-hidden="true" />
                  </a>
                  <Link
                    href={detailHref}
                    className="text-xs text-zinc-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
                  >
                    {dict.portfolio.viewDetails || dict.portfolio.viewProject}
                  </Link>
                </div>
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub ${item.title}`}
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
                >
                  <i className="fab fa-github text-sm" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </>
            ) : isFeatured && item.url ? (
              <>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-sm shadow-cyan-600/20 hover:shadow-md hover:shadow-cyan-500/25 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <span>{dict.portfolio.visitApp || dict.portfolio.viewProject}</span>
                  <i className="fas fa-chevron-right text-[10px]" aria-hidden="true" />
                </a>
                <Link
                  href={detailHref}
                  className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
                >
                  <span>{dict.portfolio.viewDetails || dict.portfolio.viewProject}</span>
                  <i className="fas fa-arrow-right text-xs" aria-hidden="true" />
                </Link>
              </>
            ) : (
              <>
                <Link
                  href={detailHref}
                  className="flex items-center gap-1.5 text-xs text-cyan-600 dark:text-cyan-400 hover:gap-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
                >
                  <span>{dict.portfolio.viewProject}</span>
                  <i className="fas fa-chevron-right text-[10px]" aria-hidden="true" />
                </Link>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${dict.portfolio.liveDemo || "Open"} ${item.title}`}
                    className="inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
                  >
                    <i className="fas fa-external-link-alt text-[10px]" aria-hidden="true" />
                  </a>
                )}
              </>
            )}
          </div>
        </div>
      </TiltCard3D>
    );
  };

  return (
    <section id="service" className="relative py-24 bg-white dark:bg-zinc-950 overflow-hidden" data-testid="projects">
      {/* Background subtle accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-cyan-400/5 dark:bg-cyan-400/3 blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-violet-500/5 dark:bg-violet-500/3 blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col items-center">
          <div className="illus-scroll-settle flex justify-center mb-4">
            <ProjectsIllustration className="w-[170px] h-[85px] sm:w-[210px] sm:h-[105px]" />
          </div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="section-accent-line" />
            <span className="text-sm font-bold uppercase tracking-wider section-label">
              {dict.portfolio.sectionLabel}
            </span>
            <span className="section-accent-line" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-800 dark:text-white leading-tight">
            {dict.portfolio.sectionTitle}
          </h2>
          {hasFeatured && dict.portfolio.flagshipSubtitle && (
            <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl">
              {dict.portfolio.flagshipSubtitle}
            </p>
          )}
        </div>

        {/* Search & Category Filter Controls */}
        <div className="mb-12 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <i
                className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-xs text-zinc-400 dark:text-zinc-500 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={dict.portfolio.searchPlaceholder || "Search projects, stack, or category..."}
                aria-label={dict.portfolio.searchPlaceholder || "Search projects"}
                data-testid="projects-search-input"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-hidden transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={dict.portfolio.clearSearch || "Clear search"}
                  data-testid="projects-clear-search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 p-1 cursor-pointer"
                >
                  <i className="fas fa-times text-xs" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Result count */}
            <p className="text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400" data-testid="projects-count">
              {showingText}
            </p>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Project categories"
            data-testid="projects-filter-pills"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={isActive}
                  data-testid={`filter-pill-${cat.id}`}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500 to-indigo-500 text-white border-transparent shadow-sm shadow-cyan-500/20"
                      : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-cyan-400/60 hover:text-cyan-600 dark:hover:text-cyan-400"
                  }`}
                >
                  <span>{categoryLabels[cat.id]}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <div
            className="text-center py-16 px-6 rounded-2xl bg-white/80 dark:bg-zinc-900/50 border border-dashed border-zinc-300 dark:border-zinc-700"
            data-testid="projects-empty-state"
          >
            <i className="fas fa-folder-open text-3xl text-zinc-400 dark:text-zinc-600 mb-3" aria-hidden="true" />
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mb-4">
              {dict.portfolio.filterEmpty || "No projects match this filter or search query."}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              data-testid="projects-reset-filters"
              className="px-5 py-2 rounded-full text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 text-white transition-colors cursor-pointer"
            >
              {dict.portfolio.resetFilters || "Reset Filters"}
            </button>
          </div>
        ) : (
          <>
            {/* Tier 1: Flagship Featured Showcase */}
            {hasFeatured && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mb-16">
                {featuredItems.map((item) => (
                  <ScrollReveal
                    key={`featured-${getProjectSlug(item.title)}`}
                    delay={item.delay || "0.2s"}
                    direction="up"
                    className="h-full"
                  >
                    {renderCard(item, true)}
                  </ScrollReveal>
                ))}
              </div>
            )}

            {/* Tier 2: Catalog Divider & Sub-Header */}
            {hasFeatured && regularItems.length > 0 && (
              <div className="pt-16 mt-8 border-t border-zinc-200/70 dark:border-zinc-800/70 text-center max-w-2xl mx-auto mb-12 flex flex-col items-center">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="section-accent-line" />
                  <span className="text-xs font-bold uppercase tracking-wider section-label">
                    {dict.portfolio.catalogLabel || "Catalog & Archive"}
                  </span>
                  <span className="section-accent-line" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-800 dark:text-white leading-tight">
                  {dict.portfolio.allProjectsTitle || "Pustaka Proyek & Karya Lainnya"}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-lg">
                  {dict.portfolio.allProjectsSubtitle || "Eksplorasi aplikasi web, pustaka Android, dan kontribusi open source lainnya."}
                </p>
              </div>
            )}

            {/* Regular Project Grid */}
            {visibleRegularItems.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {visibleRegularItems.map((item) => (
                  <ScrollReveal
                    key={getProjectSlug(item.title)}
                    delay={item.delay}
                    direction="up"
                    className="h-full"
                  >
                    {renderCard(item, false)}
                  </ScrollReveal>
                ))}
              </div>
            )}

            {/* Show More / Show Less Toggle */}
            {!isFiltering && regularItems.length > INITIAL_REGULAR_LIMIT && (
              <div className="mt-12 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllRegular((prev) => !prev)}
                  data-testid="projects-toggle-more"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 shadow-xs transition-all duration-200 cursor-pointer"
                >
                  <span>
                    {showAllRegular
                      ? dict.portfolio.showLess || "Show Less"
                      : `${dict.portfolio.showMore || "Show More"} (${hiddenRegularCount} ${dict.portfolio.remainingLabel || "remaining"})`}
                  </span>
                  <i
                    className={`fas ${showAllRegular ? "fa-chevron-up" : "fa-chevron-down"} text-xs`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
