"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** 등장 지연(ms) — 카드 목록에 인덱스를 곱해 넣으면 순차적으로 나타납니다. */
  delay?: number;
  className?: string;
};

/** 관찰이 실패하더라도 이 시간이 지나면 무조건 보여줍니다. */
const FAILSAFE_MS = 1200;

/**
 * 뷰포트에 들어올 때 한 번만 페이드업으로 등장시키는 래퍼.
 *
 * 등장 전에는 opacity 0 이므로, 관찰이 동작하지 않는 상황에서 섹션이
 * 통째로 빈 화면이 되지 않도록 세 가지 안전장치를 둡니다.
 *  1. IntersectionObserver 미지원 → 즉시 표시
 *  2. 동작 축소 설정(prefers-reduced-motion) → 애니메이션 없이 즉시 표시
 *  3. 화면 안에 있는데도 FAILSAFE_MS 안에 관찰이 안 걸리면 강제 표시
 *
 * 3번은 "화면 안"일 때만입니다. 아직 스크롤이 닿지 않은 요소는 그대로
 * 숨겨 두어야 내려갈 때 비로소 등장합니다.
 */
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"hidden" | "animate" | "instant">(
    "hidden",
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let observer: IntersectionObserver | undefined;
    let failsafe = 0;

    /**
     * 첫 페인트 이후에 판단합니다.
     * 효과 본문에서 곧바로 setState 하면 렌더가 연쇄로 일어납니다.
     */
    const raf = requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion || typeof IntersectionObserver === "undefined") {
        setState("instant");
        return;
      }

      // 새로고침 등으로 이미 화면 안(또는 위)에 있으면 기다릴 이유가 없습니다.
      if (el.getBoundingClientRect().top < window.innerHeight) {
        setState("animate");
        return;
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setState("animate");
            observer?.disconnect();
          }
        },
        { threshold: 0.05, rootMargin: "0px 0px -40px 0px" },
      );
      observer.observe(el);

      failsafe = window.setTimeout(() => {
        /**
         * 화면 안에 있는데도 관찰이 안 먹은 경우에만 강제로 보여줍니다.
         *
         * 아직 아래에 있는 요소까지 켜 버리면, 보이지도 않는 자리에서
         * 등장이 끝나 버립니다. 그 상태로 스크롤해 내려가면 관찰이 그제야
         * 걸려 같은 요소가 한 번 더 재생되고, 화면에는 "이미 다 떠 있던
         * 내용이 다시 나타나는" 것처럼 보입니다.
         */
        const r = el.getBoundingClientRect();
        if (r.top >= window.innerHeight || r.bottom <= 0) return;

        observer?.disconnect();
        setState((prev) => (prev === "hidden" ? "instant" : prev));
      }, FAILSAFE_MS);
    });

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      window.clearTimeout(failsafe);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={state === "animate" ? { animationDelay: `${delay}ms` } : undefined}
      className={`${
        state === "animate"
          ? "animate-fade-up"
          : state === "instant"
            ? ""
            : "reveal-hidden"
      } ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
