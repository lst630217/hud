"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";
import { CONVERSIONS, type AnalyticsIds } from "@/lib/analytics";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    wcs?: { inflow?: (host?: string) => void };
    wcs_do?: () => void;
    wcs_add?: Record<string, string>;
  }
}

/**
 * 어떤 링크를 어떤 전환으로 셀지.
 *
 * 컴포넌트마다 onClick 을 달지 않고 **문서 전체의 클릭을 한 곳에서**
 * 받습니다. 전화번호 버튼만 해도 헤더·연락처 카드·모바일 하단 고정
 * 버튼 세 군데에 있고, 앞으로 하나 더 늘면 거기에 onClick 을 다는
 * 것을 잊기 마련입니다. 주소 꼴로 판별하면 빠질 수가 없습니다.
 */
function conversionFor(href: string) {
  if (href.startsWith("tel:")) return CONVERSIONS.call;
  if (href.startsWith("sms:")) return CONVERSIONS.sms;
  if (href.includes("kakao.com")) return CONVERSIONS.kakao;
  return null;
}

/**
 * 측정 도구.
 *
 * ID 가 없으면 아무 스크립트도 넣지 않습니다. 설정 전에는 이 컴포넌트가
 * 통째로 빈 것과 같습니다.
 *
 * `afterInteractive` 로 둡니다. 첫 화면 글자·사진보다 늦게 받아야
 * LCP 를 늦추지 않습니다. 이미 폰트 263KB 와 히어로 사진이 먼저
 * 받아가는 중이라 여기에 한 자리를 더 보태면 안 됩니다.
 */
export default function Analytics({ ids }: { ids: AnalyticsIds }) {
  const { ga, naver } = ids;
  const pathname = usePathname();
  const firstPath = useRef(true);

  /**
   * 페이지 이동 기록.
   *
   * `gtag('config', …)` 는 **첫 로드 한 번만** page_view 를 보냅니다.
   * 이 사이트는 홈 → /qna → /qna/<글> 이 클라이언트 이동이라, 그대로
   * 두면 게시판으로 들어간 경로가 통째로 집계에서 빠집니다. 헤더·푸터
   * 메뉴를 절대 경로로 바꾸면서 홈으로 가는 링크를 12개 만들어 둔
   * 참이라 더 그렇습니다.
   *
   * 첫 경로는 건너뜁니다. config 가 이미 보냈으므로 여기서 또 보내면
   * 홈 조회수가 두 배로 잡힙니다.
   */
  useEffect(() => {
    if (!ga) return;
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    window.gtag?.("event", "page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [ga, pathname]);

  useEffect(() => {
    if (!ga && !naver) return;

    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link) return;
      const name = conversionFor(link.getAttribute("href") ?? "");
      if (!name) return;
      window.gtag?.("event", name, {
        // 어느 자리의 버튼이 눌렸는지. 헤더/연락처/하단 고정을 구분합니다.
        placement: link.closest("[data-cta]")?.getAttribute("data-cta") ?? "",
      });
    }

    // 캡처 단계에서 받습니다. 링크가 곧바로 다른 앱(전화·문자)으로
    // 넘어가므로, 버블링을 기다리면 기록 전에 페이지를 떠날 수 있습니다.
    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, [ga, naver]);

  if (!ga && !naver) return null;

  return (
    <>
      {ga ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga}');`}
          </Script>
        </>
      ) : null}

      {naver ? (
        <Script id="naver-wcs" strategy="afterInteractive">
          {`(function(){var s=document.createElement('script');s.src='//wcs.naver.net/wcslog.js';s.onload=function(){if(!window.wcs_add)window.wcs_add={};window.wcs_add.wa='${naver}';if(window.wcs)window.wcs.inflow();if(window.wcs_do)window.wcs_do()};document.head.appendChild(s)})();`}
        </Script>
      ) : null}
    </>
  );
}
