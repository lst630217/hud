import "./globals.css";
import Link from "next/link";
import { KakaoIcon, PhoneIcon } from "@/components/icons";
import { PRELOAD_FONTS } from "@/lib/fonts";
import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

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
  title: "페이지를 찾을 수 없습니다 | 해운대 고구려 룸싸롱",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  const d = getDictionary("ko");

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
        <main className="container-page flex min-h-dvh flex-col justify-center py-20">
          <p className="text-xs tracking-[0.3em] text-gold-soft uppercase">
            404
          </p>
          <h1 className="mt-5 font-serif text-[clamp(1.75rem,6vw,2.75rem)] leading-tight font-semibold text-cream">
            페이지를 찾을 수 없습니다
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted">
            주소가 바뀌었거나 글이 지워졌을 수 있습니다. 찾으시는 내용이
            있으시면 전화나 카카오톡으로 편하게 말씀해 주세요.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={site.phoneHref}
              aria-label={`${d.hero.ctaCall} ${site.phone}`}
              className="flex items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-lg font-bold whitespace-nowrap text-ink transition-colors hover:bg-gold-soft"
            >
              <PhoneIcon className="size-6 shrink-0" />
              {site.phone}
            </a>
            <a
              href={site.kakaoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 rounded-full bg-[#fee500] px-8 py-4 text-base font-bold whitespace-nowrap text-[#191600] transition-opacity hover:opacity-90"
            >
              <KakaoIcon className="size-5 shrink-0" />
              {d.hero.ctaKakao}
            </a>
          </div>

          <div className="mt-10 flex flex-col gap-2.5 border-t border-line pt-8 sm:flex-row">
            <Link
              href="/"
              className="rounded-full border border-line px-6 py-3.5 text-center text-sm font-bold text-cream/85 transition-colors hover:border-gold hover:text-gold"
            >
              첫 화면으로
            </Link>
            <Link
              href="/qna"
              className="rounded-full border border-line px-6 py-3.5 text-center text-sm font-bold text-cream/85 transition-colors hover:border-gold hover:text-gold"
            >
              {d.qna.listCta}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
