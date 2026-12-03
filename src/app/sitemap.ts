import { existsSync } from "node:fs";
import { join } from "node:path";
import type { MetadataRoute } from "next";
import { LOCALES, languageAlternates, localeUrl } from "@/lib/i18n";
import { images } from "@/lib/images";
import { listQna, qnaPath } from "@/lib/qna";
import { site } from "@/lib/site";
import { isSupabaseConfigured } from "@/lib/supabase";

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
   * 공개된 글만 담깁니다. 0건이면 아래에서 빌드를 멈춥니다.
   *
   * 게시판은 한국어 전용이라 hreflang 대체 주소를 달지 않습니다.
   * 번역본이 없는데 alternate 를 선언하면 거짓말이 됩니다.
   */
  const qna = await listQna(1000);

  /**
   * 글이 0건일 때.
   *
   * 조용히 빈 배열을 쓰면 /qna 와 글 주소 16개가 사이트맵에서 통째로
   * 빠집니다 — 20개 중 17개, 85% 인데 아무도 모릅니다. 인수인계 문서에
   * "배포본 게시판이 총 0개로 나왔다" 가 적혀 있으니 실제로 있었던 일입니다.
   *
   * 그래서 한때 무조건 throw 했는데 **그게 더 나빴습니다.** 이 경로는
   * 정적이 아니라 요청마다 실행됩니다(빌드 결과의 ƒ). 운영 중에
   * Supabase 가 잠깐 흔들리면 빌드가 아니라 요청 때마다 500 을
   * 돌려주고, 색인 도구는 사이트맵 전체를 실패로 기록합니다.
   *
   * 두 경우를 가릅니다.
   *   설정값이 아예 없다 -> 배포 실수입니다. 던져서 눈에 띄게 합니다.
   *   설정은 있는데 0건이다 -> 일시 장애로 봅니다. 정적 경로만이라도
   *     200 으로 내보내고 로그를 남깁니다. 글 주소는 /qna 에서 링크로
   *     이어지므로 크롤러가 다시 찾습니다.
   */
  if (!qna.length && !isSupabaseConfigured()) {
    throw new Error(
      "[sitemap] Supabase 설정값이 없습니다(SUPABASE_URL / " +
        "SUPABASE_PUBLISHABLE_KEY). 이대로 내보내면 사이트맵에서 /qna 와 " +
        "글 주소가 전부 빠집니다.",
    );
  }
  if (!qna.length) {
    console.error(
      "[sitemap] 공개된 문의글이 0건입니다. 설정값은 있으니 조회 실패로 " +
        "보고 정적 경로만 내보냅니다. 이 로그가 계속 보이면 Supabase 를 " +
        "확인하세요.",
    );
  }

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
    : [
        /* 조회가 실패해도 /qna 는 정적 경로라 늘 존재합니다. 입구만
           남겨 두면 크롤러가 그 아래 글을 다시 찾아갑니다. */
        {
          url: `${site.url}/qna`,
          lastModified,
          changeFrequency: "daily" as const,
          priority: 0.7,
        },
      ];

  return [...home, ...board];
}
