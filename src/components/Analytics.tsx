"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { useEffect } from "react";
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
  /**
   * 상담 채널만 셉니다.
   *
   * 처음에는 `kakao.com` 이 들어 있기만 하면 전환으로 셌는데, 오시는 길의
   * **카카오맵 링크**(map.kakao.com)가 거기 걸렸습니다. 지도를 새 탭으로
   * 여는 링크지 상담이 아닙니다. 세 언어 홈 전부에 있어서 전화·카카오
   * 비교가 통째로 어긋납니다.
   *
   * 오픈채팅(open.)과 채널(pf.)만 받습니다. 호스트 앞을 `//` 나 경로
   * 구분자로 묶어, 주소 어딘가에 글자만 섞인 경우를 거릅니다.
   */
  if (/(^|\/\/)(open|pf)\.kakao\.com/.test(href)) return CONVERSIONS.kakao;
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
  /**
   * 쪽 번호도 봅니다.
   *
   * usePathname() 은 `?page=2` 를 돌려주지 않습니다. 게시판 쪽 이동이
   * 전부 <Link> 라, 경로만 보면 /qna → /qna?page=2 에서 아무 일도
   * 일어나지 않고 그 쪽이 집계에서 빠집니다.
   */
  const query = useSearchParams().toString();

  /**
   * 페이지 이동 기록 — **여기 한 곳에서만** 보냅니다.
   *
   * `gtag('config', …)` 는 기본으로 첫 로드 때 page_view 를 한 번
   * 보내고, GA4 의 "향상된 측정" 은 브라우저 기록이 바뀔 때 또 보냅니다
   * (새 스트림에서 기본 켜짐). 거기에 이 effect 까지 더하면 클라이언트
   * 이동 한 번이 두세 건으로 잡힙니다. config 쪽을 끄고 여기로 모읍니다
   * (아래 send_page_view: false).
   *
   * 첫 경로를 건너뛰지 않습니다. config 가 더 이상 보내지 않으므로
   * 건너뛰면 홈 조회수가 통째로 빠집니다.
   *
   * page_path 는 쓰지 않습니다. GA4 는 page_location·page_title 을
   * 봅니다(page_path 는 유니버설 애널리틱스 시절 이름).
   */
  useEffect(() => {
    if (!ga) return;
    window.gtag?.("event", "page_view", {
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [ga, pathname, query]);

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
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga}',{send_page_view:false});`}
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
