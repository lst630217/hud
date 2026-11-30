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
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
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

      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#") || href === "#") return;

      const target = document.getElementById(href.slice(1));
      if (!target) return;

      event.preventDefault();
      scrollTo(target);
      history.replaceState(null, "", href);
    };

    document.addEventListener("click", onClick);
    // 사용자가 직접 스크롤하면 애니메이션을 즉시 양보합니다.
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);

    return () => {
      stop();
      document.removeEventListener("click", onClick);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);

  return null;
}
