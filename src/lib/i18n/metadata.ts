import type { Metadata } from "next";
import {
  getDictionary,
  languageAlternates,
  localePath,
  localeUrl,
  type Locale,
} from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * 언어별 메타데이터.
 *
 * canonical 은 해당 언어 URL 을 가리키고, alternates.languages 로
 * hreflang(ko / ja / zh-Hans / x-default)을 모두 선언합니다.
 * 같은 내용의 페이지가 언어별로 나뉘어 있을 때 검색엔진이 중복으로
 * 보지 않도록 하는 핵심 설정입니다.
 */
export function buildMetadata(locale: Locale): Metadata {
  const d = getDictionary(locale);
  const title = `${d.brand.seoName} | ${d.meta.titleSuffix}`;

  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s | ${d.brand.seoName}` },
    description: d.meta.description,
    keywords: [...d.meta.keywords],
    applicationName: d.brand.seoName,
    category: "nightlife",
    alternates: {
      canonical: localePath(locale),
      languages: languageAlternates(),
    },
    openGraph: {
      type: "website",
      locale: d.ogLocale,
      url: localeUrl(locale),
      siteName: d.brand.seoName,
      title,
      description: d.meta.description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: d.meta.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
      other: process.env.NEXT_PUBLIC_NAVER_VERIFICATION
        ? {
            "naver-site-verification":
              process.env.NEXT_PUBLIC_NAVER_VERIFICATION,
          }
        : {},
    },
  };
}
