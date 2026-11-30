import { ja } from "./ja";
import { ko, type Dictionary } from "./ko";
import { zh } from "./zh";
import { site } from "@/lib/site";

export type { Dictionary };

/** 한국어가 기본이며 루트 경로(/)를 씁니다. 나머지는 /ja, /zh. */
export const DEFAULT_LOCALE = "ko" as const;
export const LOCALES = ["ko", "ja", "zh"] as const;
export type Locale = (typeof LOCALES)[number];

/** 기본 언어를 제외한 목록 — [locale] 라우트의 generateStaticParams 에 씁니다. */
export const SUB_LOCALES = LOCALES.filter(
  (l): l is Exclude<Locale, "ko"> => l !== DEFAULT_LOCALE,
);

const DICTIONARIES: Record<Locale, Dictionary> = { ko, ja, zh };

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

/** 언어별 경로. 기본 언어는 루트를 그대로 씁니다. */
export function localePath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? "/" : `/${locale}`;
}

export function localeUrl(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? site.url : `${site.url}/${locale}`;
}

/**
 * hreflang 용 대체 URL 목록.
 * x-default 는 기본 언어(한국어)를 가리킵니다.
 */
export function languageAlternates(): Record<string, string> {
  const entries: Record<string, string> = {};
  for (const locale of LOCALES) {
    entries[getDictionary(locale).htmlLang] = localeUrl(locale);
  }
  entries["x-default"] = localeUrl(DEFAULT_LOCALE);
  return entries;
}
