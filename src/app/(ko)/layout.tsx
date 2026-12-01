import type { Viewport } from "next";
import "../globals.css";
import { PRELOAD_FONTS } from "@/lib/fonts";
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
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
