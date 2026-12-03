import { Suspense } from "react";
import type { Viewport } from "next";
import { notFound } from "next/navigation";
import "../../globals.css";
import { PRELOAD_FONTS } from "@/lib/fonts";
import {
  DEFAULT_LOCALE,
  getDictionary,
  isSubLocale,
  SUB_LOCALES,
} from "@/lib/i18n";
import Analytics from "@/components/Analytics";
import { analyticsIds } from "@/lib/analytics";
import { buildMetadata } from "@/lib/i18n/metadata";

/**
 * ko 는 루트(/)가 담당하므로 여기서는 ja / zh 만 생성합니다.
 * 목록에 없는 경로는 아래 isLocale 검사에서 notFound() 로 떨어집니다.
 * (cacheComponents 사용 시 dynamicParams 설정은 쓸 수 없습니다)
 */
export function generateStaticParams() {
  return SUB_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isSubLocale(locale)) notFound();
  return buildMetadata(locale);
}

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
};

export default async function IntlLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  /**
   * 여기서는 notFound() 를 던지지 않습니다.
   *
   * 레이아웃이 던지면 404 화면을 감쌀 틀 자체가 사라져서, Next 가
   * 영어 기본 화면을 내보냅니다. /foobar 가 그랬습니다 — [locale] 이
   * 아무 한 글자 경로나 잡기 때문에 전역 404 까지도 가지 못합니다.
   *
   * 404 **상태 코드**는 위 generateMetadata 의 notFound() 가 냅니다.
   * 그쪽은 첫 바이트보다 먼저 돌기 때문입니다. 여기서는 틀만 세워 두고,
   * 화면은 page.tsx 의 notFound() 가 not-found.tsx 로 넘깁니다.
   */
  const safe = isSubLocale(locale) ? locale : DEFAULT_LOCALE;

  return (
    <html lang={getDictionary(safe).htmlLang}>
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
          * 프리렌더를 거부합니다(/qna/[id] 에서 빌드가 깨졌습니다).
          * 화면에 그리는 것이 없으므로 fallback 은 없습니다.
          */}
        <Suspense fallback={null}>
          <Analytics ids={analyticsIds()} />
        </Suspense>
      </body>
    </html>
  );
}
