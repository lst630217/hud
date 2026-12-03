import "./globals.css";
import NotFoundBody from "@/components/NotFoundBody";
import { site } from "@/lib/site";
import { PRELOAD_FONTS } from "@/lib/fonts";

/**
 * 어느 경로에도 맞지 않는 주소(/foobar 같은)에서 나가는 화면.
 *
 * `(ko)/not-found.tsx` 는 notFound() 가 불린 **경로 안에서만** 쓰입니다.
 * 아예 매칭되는 경로가 없으면 Next 가 렌더를 건너뛰고 기본 화면을
 * 내보냅니다 — 영어 한 줄에 헤더도 전화번호도 없는 그 화면입니다.
 *
 * 루트 레이아웃이 (ko)·(intl) 둘로 나뉘어 있어 공통 레이아웃으로
 * 404 를 만들 수 없습니다. 문서가 바로 그 경우에 쓰라고 적어 둔 것이
 * global-not-found 입니다(next.config.ts 의 experimental.globalNotFound).
 *
 * 레이아웃을 거치지 않으므로 html·body·전역 스타일·폰트를 **여기서
 * 직접** 갖춰야 합니다. 머리말·바닥글까지 두르지는 않습니다. 그것들은
 * 사전과 DB 를 끌어와 이 가벼운 경로를 무겁게 만듭니다. 돌아갈 길과
 * 연락처만 둡니다.
 */
export const metadata = {
  /**
   * 이 파일은 루트 레이아웃을 건너뛰므로 buildMetadata() 가 넣어 주는
   * metadataBase 를 물려받지 못합니다. 그런데 app/opengraph-image.jpg
   * 규약은 그대로 붙어서, 베이스 없는 절대 주소가 만들어집니다 —
   * 실제로 og:image 가 http://localhost:3000 을 가리키고 있었습니다.
   * Vercel 에서는 VERCEL_URL(프리뷰 도메인)로 떨어질 수 있어 더 나쁩니다.
   */
  metadataBase: new URL(site.url),
  title: "페이지를 찾을 수 없습니다 | 해운대 고구려 룸싸롱",
  /* robots 는 적지 않습니다. Next 가 404 응답에 noindex 를 이미 넣어서,
     같이 선언하면 <meta name="robots"> 가 두 개 나갑니다 — 실측으로
     /foobar 와 /qna/999999 에 noindex 와 noindex, nofollow 둘이
     붙었습니다. 둘 중 무엇을 따를지는 규정에 없습니다. 404 는 상태
     코드 자체가 색인을 막으므로 Next 가 넣는 쪽으로 충분합니다. */
};

export default function GlobalNotFound() {
  return (
    <html lang="ko">
      <head>
        {PRELOAD_FONTS.map((href) => (
          <link
            key={href}
            rel="preload"
            as="font"
            type="font/woff2"
            href={href}
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body className="min-h-dvh bg-ink">
        <NotFoundBody />
      </body>
    </html>
  );
}
