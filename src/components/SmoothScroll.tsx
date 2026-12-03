"use client";

import { useEffect } from "react";

const DURATION = 620;

/**
 * easeOutCubic — 누르자마자 움직이고 끝에서 멈춥니다.
 *
 * 전에는 easeInOutCubic 이었는데 **처음 100ms 에 7px** 밖에 가지
 * 않았습니다(총 817px 중 1%). 누른 뒤 한참 가만히 있다가 갑자기
 * 미끄러지는 느낌이라 "바로 이동이 안 된다" 는 말이 나왔습니다.
 * 들어갈 때 천천히 붙는 멋은 **이미 보고 있던 자리에서 출발하는
 * 스크롤에는 맞지 않습니다.** 눌렀으면 바로 움직여야 합니다.
 * 같은 거리에서 100ms 에 335px(41%) 로 바뀝니다.
 */
function ease(t: number) {
  return 1 - (1 - t) ** 3;
}

function headerOffset() {
  const header = document.querySelector("header");
  return header instanceof HTMLElement ? header.offsetHeight : 64;
}

/**
 * 같은 페이지 앵커(#about 등) 이동을 직접 애니메이션합니다.
 *
 * CSS `scroll-behavior: smooth` 는 브라우저마다 속도와 가감속이 달라
 * 긴 페이지에서 뚝 끊기는 느낌이 납니다. 고정 헤더 높이만큼 보정하면서
 * 일정한 이징으로 이동시켜 체감을 통일합니다.
 * 동작 축소 설정(prefers-reduced-motion)이면 즉시 이동합니다.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)",
    ).matches;

    let frame = 0;
    let cancelled = false;

    const stop = () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };

    function scrollTo(target: HTMLElement) {
      const start = window.scrollY;
      const end =
        target.getBoundingClientRect().top + start - headerOffset() - 8;
      const distance = end - start;

      if (reduceMotion || Math.abs(distance) < 2) {
        window.scrollTo({ top: end, behavior: "instant" });
        return;
      }

      const startedAt = performance.now();
      cancelled = false;

      const step = (now: number) => {
        if (cancelled) return;
        const progress = Math.min(1, (now - startedAt) / DURATION);
        /**
         * `behavior: "instant"` 가 꼭 필요합니다.
         *
         * globals.css 가 html 에 `scroll-behavior: smooth` 를 걸어
         * 두었습니다. 그대로 두면 **우리가 매 프레임 찍는 목표마다
         * 브라우저가 또 자기 애니메이션을 겁니다.** 두 애니메이션이
         * 서로를 쫓아다녀 620ms 짜리가 1.1초로 늘어지고 화면이
         * 움찔거렸습니다. 여기서는 프레임 값을 그대로 적용하고,
         * 부드러움은 위 ease 가 만듭니다.
         */
        window.scrollTo({
          top: start + distance * ease(progress),
          behavior: "instant",
        });
        if (progress < 1) frame = requestAnimationFrame(step);
      };

      frame = requestAnimationFrame(step);
    }

    const onClick = (event: MouseEvent) => {
      // 새 탭/다운로드 등 브라우저 기본 동작은 건드리지 않습니다.
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const link = (event.target as Element | null)?.closest?.("a");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.target && link.target !== "_self") return;

      /**
       * 같은 페이지 안의 앵커만 가로챕니다.
       *
       * 메뉴가 `#about` 이 아니라 `/#about` 처럼 절대 경로로 적혀
       * 있습니다. 게시판 페이지에도 같은 헤더가 들어가는데 거기에는
       * 그 id 가 없어서, 앵커만 적어 두면 아무 데도 가지 않는
       * 링크가 되기 때문입니다.
       *
       * 그래서 글자 그대로 `#` 으로 시작하는지 보지 않고, **풀어낸
       * 주소가 지금 보고 있는 페이지와 같은지** 를 봅니다. 홈에서는
       * 여기서 가로채 부드럽게 움직이고, 게시판에서는 가로채지 않아
       * 브라우저가 홈으로 이동한 뒤 그 자리로 갑니다.
       */
      const href = link.getAttribute("href");
      if (!href) return;

      const url = new URL(link.href);
      if (url.origin !== location.origin) return;
      if (url.pathname !== location.pathname) return;
      if (!url.hash || url.hash === "#") return;

      const target = document.getElementById(
        decodeURIComponent(url.hash.slice(1)),
      );
      if (!target) return;

      event.preventDefault();
      scrollTo(target);
      history.replaceState(null, "", url.hash);
    };

    /**
     * 다른 페이지에서 `/#about` 으로 넘어왔을 때의 착지 보정.
     *
     * CSS 의 `scroll-padding-top: var(--header-h)` 가 있지만 그것만으로는
     * 모자랍니다. 브라우저가 세워 준 **뒤에** 사진이 자리를 잡으면서
     * 글이 아래로 밀려나기 때문입니다. 게시판에서 넘어오면 192px
     * 어긋났습니다.
     *
     * 끌어당기는 방식이 중요합니다. 처음에는 420ms 뒤에 `scrollTo` 로
     * 뚝 끊어 옮겼는데, 멀쩡히 서 있던 화면이 갑자기 튀어서 움찔하는
     * 느낌만 남았습니다. 같은 애니메이션으로 미끄러뜨리면 "자리를
     * 잡는 중" 으로 읽힙니다.
     *
     * 24px 미만이면 건드리지 않고, 그 사이 손님이 직접 스크롤했으면
     * 보고 있는 자리를 빼앗지 않습니다.
     */
    let touched = false;
    const markTouched = () => {
      touched = true;
    };
    const landing = location.hash.length > 1 ? location.hash.slice(1) : "";
    const landingTimer = landing
      ? setTimeout(() => {
          const target = document.getElementById(decodeURIComponent(landing));
          if (!target || touched) return;
          const off = target.getBoundingClientRect().top - headerOffset() - 8;
          if (Math.abs(off) < 24) return;
          scrollTo(target);
        }, 500)
      : undefined;

    document.addEventListener("click", onClick);
    window.addEventListener("touchstart", markTouched, { passive: true });
    window.addEventListener("wheel", markTouched, { passive: true });
    // 사용자가 직접 스크롤하면 애니메이션을 즉시 양보합니다.
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);

    return () => {
      stop();
      clearTimeout(landingTimer);
      document.removeEventListener("click", onClick);
      window.removeEventListener("touchstart", markTouched);
      window.removeEventListener("wheel", markTouched);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);

  return null;
}
