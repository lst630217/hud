import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import "./globals.css";
import { keywords, site } from "@/lib/site";

const notoSans = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const notoSerif = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

/** 검색 결과에 그대로 노출되는 제목 — 1순위 키워드를 앞에 둡니다. */
const pageTitle = `${site.seoName} | 해운대 송정 프라이빗 룸`;

/** 검색 결과 본문. 지역명·업종·혜택·전화번호를 한 문장 안에 담습니다. */
const pageDescription = `${site.seoName} — 해운대 송정 프라이빗 룸. 부산 전 지역 무료 픽업, 방문 전 금액 안내, 룸마다 완전히 분리된 공간. 해운대·부산 룸싸롱 예약 문의 ${site.phone}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: pageTitle,
    template: `%s | ${site.seoName}`,
  },
  description: pageDescription,
  keywords: [...keywords],
  applicationName: site.seoName,
  authors: [{ name: site.seoName }],
  category: "nightlife",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: site.url,
    siteName: site.seoName,
    title: pageTitle,
    description: pageDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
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
  /**
   * 서치 콘솔 소유 확인용. 값이 없으면 태그가 출력되지 않습니다.
   * 구글: Search Console, 네이버: 서치어드바이저에서 발급받아 환경변수에 넣으세요.
   */
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_NAVER_VERIFICATION
      ? { "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_VERIFICATION }
      : {},
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${notoSans.variable} ${notoSerif.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
