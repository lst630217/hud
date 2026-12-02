import { existsSync } from "node:fs";
import { join } from "node:path";
import type { MetadataRoute } from "next";
import { LOCALES, languageAlternates, localeUrl } from "@/lib/i18n";
import { images } from "@/lib/images";
import { listQna, qnaPath } from "@/lib/qna";
import { site } from "@/lib/site";

/**
 * 페이지에 실제로 쓰이는 사진의 절대 주소.
 *
 * 사이트맵의 이미지 확장(`<image:image>`)에 넣어 구글 이미지 검색이
 * 업장 사진을 함께 가져가게 합니다. 한 페이지짜리 사이트라 본문에서
 * 가져갈 단서가 적은데, 사진은 "해운대 고구려" 같은 검색에서 따로
 * 노출될 수 있는 몇 안 되는 수단입니다.
 *
 * caption·title 하위 태그는 구글이 더 이상 읽지 않으므로 loc 만 넣습니다.
 * 설명은 페이지의 alt 속성에서 가져갑니다.
 *
 * 매니페스트를 통째로 돌리지 않고 슬롯을 적어 둡니다. 주류안내 섹션을
 * 들어내면서 drinks 가 어느 페이지에도 없는 사진이 되었는데, 사이트맵은
 * 그 페이지에 실제로 있는 이미지만 담아야 합니다. 좌우 인물 컷아웃도
 * 장식용(aria-hidden)이라 넣지 않습니다.
 */
const PAGE_IMAGES = [
  "hero",
  "aboutSpace",
  "roomQuiet",
  "roomLively",
  "roomBusiness",
  "welcome",
  "pickup",
  "serving",
  "location",
  // "선택하는 이유" 카드 네 장 — 아직 파일이 없습니다. 아래에서
  // 실제로 있는 것만 걸러내므로, 넣는 순간 사이트맵에 따라 들어옵니다.
  "reasonPrice",
  "reasonRoom",
  "reasonBottle",
  "reasonReady",
] as const satisfies readonly (keyof typeof images)[];

/**
 * 파일이 실제로 있는 것만 남깁니다.
 *
 * 사이트맵에 없는 이미지 주소를 적으면 크롤러가 404 를 받습니다.
 * 목록에 미리 적어 두고 존재 여부로 거르면, 사진을 넣기만 해도
 * 사이트맵이 따라옵니다.
 */
const imageUrls = PAGE_IMAGES.filter((slot) =>
  existsSync(join(process.cwd(), "public", images[slot].src)),
).map((slot) => `${site.url}${images[slot].src}`);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const languages = languageAlternates();
  /** 빌드 시각 — 배포할 때마다 갱신되어 크롤러에 변경을 알립니다. */
  const lastModified = new Date();

  const home = LOCALES.map((locale) => ({
    url: localeUrl(locale),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: locale === "ko" ? 1 : 0.8,
    alternates: { languages },
    images: imageUrls,
  }));

  /**
   * 문의 게시판.
   *
   * 공개된 글만 담깁니다. Supabase 가 꺼져 있으면 빈 배열이 와서 홈
   * 세 개만 남습니다 — 사이트맵이 깨지지 않습니다.
   *
   * 게시판은 한국어 전용이라 hreflang 대체 주소를 달지 않습니다.
   * 번역본이 없는데 alternate 를 선언하면 거짓말이 됩니다.
   */
  const qna = await listQna(1000);
  const board = qna.length
    ? [
        {
          url: `${site.url}/qna`,
          lastModified: new Date(qna[0].createdAt),
          changeFrequency: "daily" as const,
          priority: 0.7,
        },
        ...qna.map((item) => ({
          // 사이트맵의 주소는 퍼센트 인코딩합니다. 한글을 그대로 적으면
          // 사이트맵 규격(RFC 3986)에 맞지 않습니다. 구글은 받아주지만
          // 네이버·빙까지 생각하면 규격대로 두는 편이 안전합니다.
          url: `${site.url}${encodeURI(qnaPath(item))}`,
          lastModified: new Date(item.answeredAt ?? item.createdAt),
          changeFrequency: "monthly" as const,
          priority: 0.6,
        })),
      ]
    : [];

  return [...home, ...board];
}
