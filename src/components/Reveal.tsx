"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** 등장 지연(ms) — 카드 목록에 인덱스를 곱해 넣으면 순차적으로 나타납니다. */
  delay?: number;
  className?: string;
};

/** 뷰포트에 들어올 때 한 번만 페이드업으로 등장시키는 래퍼. */
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={shown ? { animationDelay: `${delay}ms` } : undefined}
      className={`${shown ? "animate-fade-up" : "opacity-0"} ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
