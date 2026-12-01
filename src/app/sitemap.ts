import type { MetadataRoute } from "next";
import { LOCALES, languageAlternates, localeUrl } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = languageAlternates();
  /** 빌드 시각 — 배포할 때마다 갱신되어 크롤러에 변경을 알립니다. */
  const lastModified = new Date();

  return LOCALES.map((locale) => ({
    url: localeUrl(locale),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: locale === "ko" ? 1 : 0.8,
    alternates: { languages },
  }));
}
