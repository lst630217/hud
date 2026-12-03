import { Suspense, type ReactNode } from "react";
import Analytics from "@/components/Analytics";
import { analyticsIds } from "@/lib/analytics";
import { PRELOAD_FONTS } from "@/lib/fonts";
import { getDictionary, type SubLocale } from "@/lib/i18n";

/**
 * 일본어·중국어 페이지의 공통 틀.
 *
 * 한때 `(intl)/[locale]` 하나가 두 언어를 다 받았습니다. 그게
 * **없는 주소의 404 를 막고 있었습니다.** `[locale]` 은 한 글자 경로를
 * 아무거나 잡으므로 `/foobar` 와 `/ko` 까지 이 라우트로 들어왔고,
 * 전역 404 에 도달하지 못했습니다. 레이아웃에서 notFound() 를 던지면
 * 404 를 감쌀 틀이 같이 사라져 영어 기본 화면이 나갔습니다.
 *
 * 그래서 `/ja` 와 `/zh` 를 정적 라우트로 가르고, 둘이 쓰는 본문만
 * 여기로 뽑았습니다. 맞는 라우트가 없으면 global-not-found 가 받습니다.
 * `[locale]` 의 not-found.tsx 와 "둘 중 하나만 고를 수 있다" 던 주석도
 * 같이 지웠습니다 — 둘 다 됩니다.
 *
 * 레이아웃을 둘로 늘리면서 중복이 생기는 것을 막는 것이 이 파일의
 * 몫입니다. 언어마다 다른 것은 `lang` 과 사전뿐입니다.
 */
export function IntlShell({
  locale,
  children,
}: {
  locale: SubLocale;
  children: ReactNode;
}) {
  return (
    <html lang={getDictionary(locale).htmlLang}>
      <head>
        {/* 첫 화면 글자에 바로 필요한 두 개만 미리 받습니다. */}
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

        {/* 스크립트가 없으면 등장 애니메이션을 건너뛰고 바로 보여줍니다. */}
        <noscript>
          <style>{`.reveal-hidden{opacity:1}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh">
        {children}
        {/**
         * Suspense 로 감쌉니다.
         *
         * Analytics 가 usePathname() 으로 페이지 이동을 보는데, 그것은
         * 요청마다 달라지는 값이라 감싸지 않으면 cacheComponents 가
         * 프리렌더를 거부합니다. 화면에 그리는 것이 없어 fallback 은 없습니다.
         */}
        <Suspense fallback={null}>
          <Analytics ids={analyticsIds()} />
        </Suspense>
      </body>
    </html>
  );
}
