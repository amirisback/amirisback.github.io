"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";
import type { PortfolioData } from "@/lib/content";
import type { Dictionary } from "@/lib/dictionaries";

import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { About } from "./about";
import { Projects } from "./projects";
import { Experience } from "./experience";
import { Blog } from "./blog";
import { Contact } from "./contact";
import { Footer } from "./footer";
import { BackToTop } from "./back-to-top";

interface HomeClientProps {
  initialLocale: Locale;
  dictionaries: Record<Locale, Dictionary>;
  content: PortfolioData;
}

function subscribeNoop(): () => void {
  return () => {};
}

function readCookieLocale(): Locale | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)NEXT_LOCALE=(id|en)(?:;|$)/);
  if (match && (match[1] === "id" || match[1] === "en")) {
    return match[1];
  }
  return null;
}

export function HomeClient({
  initialLocale,
  dictionaries,
  content,
}: HomeClientProps) {
  const [selectedLocale, setSelectedLocale] = useState<Locale | null>(null);
  const cookieLocale = useSyncExternalStore<Locale | null>(
    subscribeNoop,
    readCookieLocale,
    () => null
  );

  const locale: Locale = selectedLocale ?? cookieLocale ?? initialLocale;

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const handleLocaleChange = (newLocale: Locale) => {
    setSelectedLocale(newLocale);
  };

  const dict = dictionaries[locale];

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-50 antialiased selection:bg-cyan-500 selection:text-white">
      {/* Sticky header navbar */}
      <Navbar
        brand={content.navbar.brand}
        links={content.navbar.links}
        dict={dict}
        currentLang={locale}
        onLocaleChange={handleLocaleChange}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero data={content.hero} dict={dict} />

        {/* About Section */}
        <About data={content.about} dict={dict} />

        {/* Experience Section */}
        <Experience data={content.experience} dict={dict} currentLang={locale} />

        {/* Projects Section */}
        <Projects
          data={content.services}
          dict={dict}
          currentLang={locale}
          defaultCategory="android"
        />

        {/* Blog Section */}
        <Blog data={content.blog} dict={dict} />

        {/* Luxurious Contact Section */}
        <Contact data={content.footer} dict={dict} />
      </main>

      {/* Footer Section */}
      <Footer data={content.footer} dict={dict} />

      {/* Scroll back to top button */}
      <BackToTop />
    </div>
  );
}
