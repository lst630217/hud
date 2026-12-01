"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * 섹션 좌우 끝에서 밀려 들어오는 인물 컷아웃.
 *
 * `relative overflow-hidden` 인 섹션 안에 장식 레이어로 넣어 쓰며,
 * 스크롤로 화면에 들어올 때 한 번만 재생됩니다.
 *
 * 래퍼 높이를 이미지 비율로 고정하는 점이 중요합니다. `fill` 로 늘려두면
 * 래퍼가 섹션 높이만큼 커지는데, 아래쪽 페이드 마스크가 래퍼 기준이라
 * 정작 인물이 거의 다 지워집니다.
 *
 * 파일이 없는 쪽은 렌더하지 않습니다.
 */
const SRC = {
  left: { src: "/images/figure-left.webp", width: 1086, height: 1500 },
  right: { src: "/images/figure-right.webp", width: 922, height: 1500 },
} as const;

/** 발밑을 배경에 자연스럽게 묻히게 합니다. */
const fadeBottom = {
  maskImage:
    "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.6) 10%, #000 30%)",
  WebkitMaskImage:
    "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.6) 10%, #000 30%)",
} as const;

export default function SideFigures({
  hasLeft,
  hasRight,
}: {
  hasLeft: boolean;
  hasRight: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let observer: IntersectionObserver | undefined;
    const raf = requestAnimationFrame(() => {
      if (typeof IntersectionObserver === "undefined") {
        setShown(true);
        return;
      }
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setShown(true);
            observer?.disconnect();
          }
        },
        { threshold: 0.15 },
      );
      observer.observe(el);
    });

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
    };
  }, []);

  if (!hasLeft && !hasRight) return null;

  const common =
    "absolute bottom-0 hidden h-auto brightness-[0.78] saturate-[0.9] xl:block";

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      {hasLeft ? (
        <Image
          {...SRC.left}
          alt=""
          sizes="(min-width: 1536px) 26rem, 20rem"
          style={fadeBottom}
          className={`${common} -left-8 w-[20rem] 2xl:-left-2 2xl:w-[26rem] ${
            shown ? "animate-slide-in-left" : "opacity-0"
          }`}
        />
      ) : null}

      {hasRight ? (
        <Image
          {...SRC.right}
          alt=""
          sizes="(min-width: 1536px) 24rem, 18rem"
          style={fadeBottom}
          className={`${common} -right-6 w-[18rem] 2xl:-right-1 2xl:w-[24rem] ${
            shown ? "animate-slide-in-right" : "opacity-0"
          }`}
        />
      ) : null}
    </div>
  );
}
