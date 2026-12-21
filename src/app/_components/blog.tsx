import Image from "next/image";
import { ScrollReveal } from "./scroll-reveal";
import { BlogIllustration } from "./menu-illustrations";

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

interface BlogProps {
  data: {
    posts: BlogPost[];
  };
  dict: {
    blog: {
      sectionLabel: string;
      sectionTitle: string;
      readMore: string;
      platformLabel?: string;
    };
  };
}

export function Blog({ data, dict }: BlogProps) {
  return (
    <section id="blog" className="relative py-24 bg-slate-50 dark:bg-zinc-950/50 overflow-hidden" data-testid="blog">
      {/* Ambient depth lighting nodes */}
      <div
        className="pointer-events-none absolute -top-24 right-10 h-96 w-96 rounded-full bg-cyan-400/5 dark:bg-cyan-400/3 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-10 h-96 w-96 rounded-full bg-indigo-500/5 dark:bg-indigo-500/3 blur-3xl"
        aria-hidden="true"
      />

      {/* Editorial coordinate micro-grid pattern with smooth radial falloff */}
      <div
        className="pointer-events-none absolute inset-0 select-none text-slate-900/[0.035] dark:text-white/[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, #000 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, #000 30%, transparent 100%)",
        }}
        aria-hidden="true"
        data-testid="blog-bg-pattern"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col items-center">
          <div className="illus-scroll-settle flex justify-center mb-4">
            <BlogIllustration className="w-[170px] h-[80px] sm:w-[210px] sm:h-[99px]" />
          </div>
          <div className="flex items-center space-x-3 mb-2">
            <span className="section-accent-line" />
            <span className="text-sm font-bold uppercase tracking-wider section-label">
              {dict.blog.sectionLabel}
            </span>
            <span className="section-accent-line" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-800 dark:text-white leading-tight">
            {dict.blog.sectionTitle}
          </h2>
        </div>

        {/* Blog Post List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {data.posts.map((post) => (
            <ScrollReveal
              key={post.url || post.title}
              delay={post.delay}
              direction="up"
              className="h-full"
            >
              <article className="h-full flex flex-col md:flex-row bg-white/90 dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200/60 dark:border-zinc-800/40 shadow-sm hover:shadow-2xl hover:shadow-cyan-500/5 hover:-translate-y-2 transition-all duration-500 rounded-2xl overflow-hidden group">
                {/* Image Section */}
                <div className="relative w-full md:w-48 h-48 md:h-auto shrink-0 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 192px"
                  />
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/30 via-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content Section */}
                <div className="p-6 md:p-8 flex flex-col justify-between flex-1">
                  <div className="space-y-3">
                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                      <span className="flex items-center">
                        <i className="far fa-user mr-1 text-cyan-500 dark:text-cyan-400" aria-hidden="true" />
                        {post.author}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gradient-to-r from-cyan-500/10 to-violet-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 dark:border-cyan-400/20">
                        <i className="far fa-list-alt mr-1" aria-hidden="true" />
                        {post.category}
                      </span>
                      <span className="flex items-center">
                        <i className="far fa-calendar-alt mr-1 text-cyan-500 dark:text-cyan-400" aria-hidden="true" />
                        {post.date}
                      </span>
                      <span className="inline-flex items-center text-zinc-500 dark:text-zinc-400">
                        <i className="fab fa-medium mr-1" aria-hidden="true" />
                        {dict.blog.platformLabel || "Medium"}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg md:text-xl font-bold text-zinc-800 dark:text-white leading-snug group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Read More Button */}
                  <div className="pt-6">
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-semibold section-label hover:gap-2 transition-all duration-300 cursor-pointer group/btn"
                    >
                      <span>{dict.blog.readMore}</span>
                      <i className="fas fa-angle-right ml-2 text-xs transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
