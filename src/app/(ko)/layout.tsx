import { Suspense } from "react";
import type { Viewport } from "next";
import "../globals.css";
import { PRELOAD_FONTS } from "@/lib/fonts";
import Analytics from "@/components/Analytics";
import { analyticsIds } from "@/lib/analytics";
import { buildMetadata } from "@/lib/i18n/metadata";

export const metadata = buildMetadata("ko");

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
};

export default function KoLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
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
