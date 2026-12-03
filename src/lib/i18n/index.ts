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
/** `/[locale]` 이 받는 언어. 한국어는 루트가 맡으므로 빠집니다. */
export type SubLocale = Exclude<Locale, typeof DEFAULT_LOCALE>;

export const SUB_LOCALES = LOCALES.filter(
  (l): l is Exclude<Locale, "ko"> => l !== DEFAULT_LOCALE,
);

const DICTIONARIES: Record<Locale, Dictionary> = { ko, ja, zh };

/**
 * `/[locale]` 경로가 받아 주는 언어인지.
 *
 * 한국어는 루트(/)가 담당하므로 여기서는 ja·zh 만입니다. isLocale 로
 * 검사하면 `/ko` 가 열려 홈과 **같은 내용이 두 주소**로 생깁니다.
 * canonical 이 `/` 를 가리켜 색인 피해는 거의 없었지만, 사이트맵에도
 * 링크에도 없는 주소가 200 을 내는 것은 그 자체로 군더더기입니다.
 */
export function isSubLocale(value: string): value is SubLocale {
  return (SUB_LOCALES as readonly string[]).includes(value);
}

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
