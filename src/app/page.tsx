import { getCurrentLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/lib/dictionaries";
import { generateWebsiteJsonLd } from "@/lib/seo";
import { readContent } from "@/lib/content";
import { HomeClient } from "./_components/home-client";

export default async function Home() {
  const [locale, idDict, enDict, content] = await Promise.all([
    getCurrentLocale(),
    getDictionary("id"),
    getDictionary("en"),
    readContent(),
  ]);
  const websiteJsonLd = generateWebsiteJsonLd(locale);

  return (
    <>
      {/* JSON-LD Structured Data — WebSite */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd),
        }}
      />
      <HomeClient
        initialLocale={locale}
        dictionaries={{ id: idDict, en: enDict }}
        content={content}
      />
    </>
  );
}
