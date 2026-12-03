"use client";

import { useEffect } from "react";

const DURATION = 760;

/** easeInOutCubic — 시작과 끝이 부드럽게 붙습니다. */
function ease(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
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
        window.scrollTo(0, end);
        return;
      }

      const startedAt = performance.now();
      cancelled = false;

      const step = (now: number) => {
        if (cancelled) return;
        const progress = Math.min(1, (now - startedAt) / DURATION);
        window.scrollTo(0, start + distance * ease(progress));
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
     * 다른 페이지에서 `/#about` 로 넘어온 경우의 착지 보정.
     *
     * 브라우저가 알아서 앵커로 보내 주기는 하지만 고정 헤더 높이를
     * 모르고, 넘어온 직후에는 사진이 아직 자리를 잡는 중이라 글이
     * 헤더 뒤로 들어가거나 한참 아래에 떨어집니다. 실제로 게시판에서
     * 넘어오면 192px 어긋났습니다.
     *
     * 사진이 자리를 잡을 시간을 주고 한 번만 맞춰 줍니다. 그 사이
     * 손님이 직접 스크롤하면 건드리지 않습니다 — 보고 있는 자리를
     * 빼앗는 것이 어긋난 것보다 나쁩니다.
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
          window.scrollTo(
            0,
            target.getBoundingClientRect().top + window.scrollY -
              headerOffset() -
              8,
          );
        }, 420)
      : undefined;

    document.addEventListener("click", onClick);
    window.addEventListener("wheel", markTouched, { passive: true });
    window.addEventListener("touchstart", markTouched, { passive: true });
    // 사용자가 직접 스크롤하면 애니메이션을 즉시 양보합니다.
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);

    return () => {
      stop();
      clearTimeout(landingTimer);
      document.removeEventListener("click", onClick);
      window.removeEventListener("wheel", markTouched);
      window.removeEventListener("touchstart", markTouched);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);

  return null;
}
