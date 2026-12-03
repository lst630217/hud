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
 * 공유 카드 이미지.
 *
 * **`openGraph` 를 선언하는 페이지는 `images` 도 같이 적어야 합니다.**
 *
 * 한때 "라우트 그룹 때문에 app/opengraph-image.jpg 규약이 안 붙는다" 고
 * 적어 두었는데 틀린 진단이었습니다. 규약은 붙습니다 — `_not-found` 는
 * openGraph 를 선언하지 않았는데도 og:image 를 받습니다. 진짜 이유는
 * **자식이 openGraph 를 선언하면 부모의 openGraph 객체가 통째로
 * 바뀌어 images 가 사라지는 것**입니다. 칸 단위로 섞이지 않습니다.
 *
 * 원인을 잘못 적어 둔 탓에 /qna 와 /qna/<글> 에서 두 번 같은 일을
 * 당했습니다. 여기 한 곳에서 만들어 쓰면 다음에 페이지를 더해도
 * 빠뜨리지 않습니다.
 */
export function ogImage(locale: Locale) {
  const d = getDictionary(locale);
  return {
    url: "/opengraph-image.jpg",
    width: 1200,
    height: 630,
    alt: `${d.brand.seoName} — ${d.meta.titleSuffix}`,
  };
}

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
  /** 사전의 완성된 제목을 그대로 씁니다 (키워드 배치를 언어별로 직접 통제). */
  const title = d.meta.title;
  const description = d.meta.description.replace("{phone}", site.phone);

  const shareImage = ogImage(locale);

  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s | ${d.brand.seoName}` },
    description,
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
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
    robots: {
      index: true,
      follow: true,
      // 일반 robots 메타에도 넣습니다. googleBot 전용 태그만 두면
      // 빙·네이버 등 다른 크롤러는 큰 이미지 미리보기를 쓰지 않습니다.
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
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
