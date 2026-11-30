import type { MetadataRoute } from "next";
import { LOCALES, languageAlternates, localeUrl } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = languageAlternates();

  return LOCALES.map((locale) => ({
    url: localeUrl(locale),
    changeFrequency: "weekly" as const,
    priority: locale === "ko" ? 1 : 0.8,
    alternates: { languages },
  }));
}
