import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readContent } from "@/lib/content";
import { getDictionary } from "@/lib/dictionaries";
import { getCurrentLocale } from "@/lib/i18n-server";
import {
  findProjectBySlug,
  getProjectDescription,
  getProjectSlug,
  getRelatedProjects,
} from "@/lib/projects";
import { generatePageSeo, generateProjectJsonLd, seoConfig } from "@/lib/seo";
import { ProjectDetailView } from "./project-detail-view";

export const dynamicParams = false;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const content = await readContent();
  return content.services.items.map((item) => ({
    slug: getProjectSlug(item.title),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [locale, content] = await Promise.all([getCurrentLocale(), readContent()]);
  const project = findProjectBySlug(content.services.items, slug);

  if (!project) {
    return generatePageSeo({
      title: "Project Not Found",
      description: "The requested project could not be found.",
      locale,
      pathname: `/projects/${slug}`,
      noIndex: true,
    });
  }

  const description = getProjectDescription(project, locale);
  const ogImage = project.thumbnail
    ? project.thumbnail.startsWith("http")
      ? project.thumbnail
      : `${seoConfig.siteUrl}${project.thumbnail.startsWith("/") ? project.thumbnail : `/${project.thumbnail}`}`
    : undefined;

  return generatePageSeo({
    title: project.title,
    description,
    locale,
    pathname: `/projects/${slug}`,
    images: ogImage ? [ogImage] : undefined,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [locale, idDict, enDict, content] = await Promise.all([
    getCurrentLocale(),
    getDictionary("id"),
    getDictionary("en"),
    readContent(),
  ]);

  const project = findProjectBySlug(content.services.items, slug);
  if (!project) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(content.services.items, project, 3);
  const projectJsonLd = generateProjectJsonLd({
    slug,
    title: project.title,
    description: getProjectDescription(project, locale),
    url: project.url,
    githubUrl: project.githubUrl,
    image: project.thumbnail,
    tags: project.tags,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd),
        }}
      />
      <ProjectDetailView
        project={project}
        relatedProjects={relatedProjects}
        initialLocale={locale}
        dictionaries={{ id: idDict, en: enDict }}
      />
    </>
  );
}
