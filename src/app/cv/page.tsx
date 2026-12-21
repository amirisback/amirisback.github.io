import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { seoConfig } from "@/lib/seo";
import { CvView } from "./cv-view";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getCurrentDictionary();

  const title = "Curriculum Vitae — Muhammad Faisal Amir | Senior Android & Software Engineer";

  const description =
    locale === "id"
      ? "Resume dan Curriculum Vitae profesional Muhammad Faisal Amir. Software Engineer berpengalaman 6+ tahun dalam ekosistem Android Native (Kotlin, Jetpack Compose) dan Web Modern (Next.js, TypeScript)."
      : "Professional Curriculum Vitae & Resume of Muhammad Faisal Amir. Software Engineer with 6+ years of experience in Native Android (Kotlin, Jetpack Compose) & Modern Web (Next.js, TypeScript).";

  return {
    title,
    description,
    alternates: {
      canonical: `${seoConfig.siteUrl}/cv`,
    },
    openGraph: {
      title,
      description,
      url: `${seoConfig.siteUrl}/cv`,
      siteName: seoConfig.siteName,
      type: "profile",
      firstName: "Muhammad Faisal",
      lastName: "Amir",
      username: "amirisback",
      images: [
        {
          url: `${seoConfig.siteUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${seoConfig.siteUrl}/og-image.png`],
    },
  };
}

export default async function CvPage() {
  const { locale, dict } = await getCurrentDictionary();

  return <CvView initialLocale={locale} dict={dict} />;
}
