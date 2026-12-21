import type { Metadata } from "next";
import { getDictionary } from "@/lib/dictionaries";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generateProfilePageJsonLd, seoConfig } from "@/lib/seo";
import { CvView } from "./cv-view";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getCurrentDictionary();

  const title = "Curriculum Vitae — Muhammad Faisal Amir | Senior Android & Software Engineer";

  const description =
    locale === "id"
      ? "Resume dan Curriculum Vitae Muhammad Faisal Amir. Android Programmer dengan 5+ tahun pengalaman full-time (sejak 2019) di Kotlin, Jetpack Compose, Clean Architecture, dan 1.150+ GitHub stars."
      : "Curriculum Vitae & Resume of Muhammad Faisal Amir. Android Programmer with 5+ years full-time experience (building Android since 2019), Kotlin, Jetpack Compose, Clean Architecture, and 1,150+ GitHub stars.";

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
  const [{ locale, dict }, idDict, enDict] = await Promise.all([
    getCurrentDictionary(),
    getDictionary("id"),
    getDictionary("en"),
  ]);
  const profileJsonLd = generateProfilePageJsonLd(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileJsonLd),
        }}
      />
      <CvView
        initialLocale={locale}
        dict={dict}
        dictionaries={{ id: idDict, en: enDict }}
      />
    </>
  );
}
