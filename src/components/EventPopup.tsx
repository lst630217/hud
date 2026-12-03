"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

/** "오늘 하루 안보기" 를 누른 시각을 저장하는 키 */
const STORAGE_KEY = "hud:promo-hidden-until";
/**
 * 첫 화면이 자리를 잡은 뒤 띄웁니다. **페이지를 연 시점** 기준입니다.
 *
 * 이전에는 이 값을 하이드레이션이 끝난 뒤부터 셌습니다. 보급형 단말에서
 * 하이드레이션에만 1.5~2초가 걸리니 팝업은 3초가 넘어서야 떴습니다.
 * 이미 흘러간 시간을 빼고 기다립니다.
 */
const OPEN_DELAY = 1200;
/** 다만 하이드레이션 직후 "툭" 튀어나오지 않도록 최소한은 띄웁니다. */
const MIN_WAIT = 260;
/** 퇴장 애니메이션 길이 — globals.css 의 dialog-out 과 맞춰야 합니다. */
const EXIT_MS = 240;

function hiddenForToday() {
  try {
    const until = Number(localStorage.getItem(STORAGE_KEY) ?? 0);
    return Number.isFinite(until) && Date.now() < until;
  } catch {
    // 시크릿 모드 등에서 localStorage 접근이 막히면 그냥 보여줍니다.
    return false;
  }
}

/**
 * 첫 방문 이벤트 팝업.
 *
 * 서버 HTML 에는 포함되지 않습니다(클라이언트 전용). 검색엔진이 보는 본문과
 * 첫 화면 렌더링에 영향을 주지 않기 위해서입니다.
 */
export default function EventPopup({ d }: { d: Dictionary }) {
  const promo = d.promo;
  const [open, setOpen] = useState(false);
  /** 퇴장 애니메이션이 끝날 때까지 DOM 에 남겨두기 위한 상태 */
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerFocus = useRef<Element | null>(null);
  const exitTimer = useRef(0);

  useEffect(() => {
    if (hiddenForToday()) return;

    const elapsed = performance.now();
    const wait = Math.max(MIN_WAIT, OPEN_DELAY - elapsed);

    const timer = window.setTimeout(() => {
      openerFocus.current = document.activeElement;
      setOpen(true);
    }, wait);

    return () => window.clearTimeout(timer);
  }, []);

  /**
   * 닫기. 저장은 즉시 하고, 사라지는 모습만 애니메이션 뒤로 미룹니다.
   * 바로 unmount 하면 "뚝" 끊겨 보입니다.
   */
  const close = useCallback((forToday = false) => {
    if (forToday) {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          String(Date.now() + 24 * 60 * 60 * 1000),
        );
      } catch {
        // 저장 실패는 무시 — 닫히기만 하면 됩니다.
      }
    }

    setClosing((already) => {
      if (already) return already;
      exitTimer.current = window.setTimeout(() => {
        setOpen(false);
        setClosing(false);
      }, EXIT_MS);
      return true;
    });
  }, []);

  useEffect(() => () => window.clearTimeout(exitTimer.current), []);

  // 열려 있는 동안 배경 스크롤 잠금 + ESC 로 닫기 + 포커스 가두기
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    /**
     * 스크롤 잠금은 한 프레임 미룹니다. body 의 overflow 를 바꾸면 레이아웃을
     * 다시 계산하는데, 그게 등장 애니메이션 첫 프레임과 겹치면 그 프레임만
     * 통째로 밀려 "턱" 걸린 것처럼 보입니다.
     */
    const lock = requestAnimationFrame(() => {
      document.body.style.overflow = "hidden";
    });
    dialogRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(lock);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (openerFocus.current instanceof HTMLElement) {
        openerFocus.current.focus();
      }
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      /**
       * backdrop-blur 를 쓰지 않습니다. 화면 전체를 덮는 레이어의 투명도를
       * 움직이면서 블러까지 걸면 매 프레임 전체를 다시 흐리게 그려야 해서,
       * 등장 구간 프레임이 절반 아래로 떨어집니다. 어둡기를 조금 올려
       * 가리는 효과만 대신합니다.
       */
      className={`fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto overscroll-contain bg-ink/92 p-5 ${
        closing ? "animate-backdrop-out" : "animate-backdrop-in"
      }`}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="promo-title"
        tabIndex={-1}
        className={`relative my-auto w-full max-w-sm overflow-hidden rounded-3xl border border-gold/35 bg-ink-card shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] outline-none ${
          closing ? "animate-dialog-out" : "animate-dialog-in"
        }`}
      >
        {/* 상단 골드 헤어라인과 은은한 광원 */}
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
          aria-hidden
        />
        {/**
         * 광원을 blur 가 아니라 그라디언트로 그립니다. blur 는 그 부분만
         * 따로 떼어 흐리게 만든 뒤 합치는 작업이라 별도 레이어가 생기는데,
         * 모달이 열리는 순간 다른 레이어들과 한꺼번에 만들어지면서
         * GPU 메모리를 몰아서 잡아먹습니다. 보이는 결과는 거의 같습니다.
         */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(201,162,92,0.16),transparent_70%)]"
          aria-hidden
        />

        <button
          type="button"
          onClick={() => close()}
          aria-label={promo.close}
          /**
           * z-20 이 꼭 필요합니다. 아래 본문 컨테이너가 relative 라
           * z-index 가 없으면 DOM 순서상 나중인 본문이 위에 깔려
           * 이 버튼이 클릭되지 않습니다.
           */
          className="absolute top-4 right-4 z-20 flex size-11 items-center justify-center rounded-full border border-line/80 text-cream/70 transition-colors hover:border-gold hover:text-gold"
        >
          <svg
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div
          className="animate-dialog-part relative px-7 pt-11 pb-7 text-center sm:px-9 sm:pt-12"
          style={{ animationDelay: closing ? "0ms" : "90ms" }}
        >
          {/* 파비콘과 같은 마름모 엠블럼 — 브랜드 일관성 */}
          <svg
            className="mx-auto size-11 text-gold"
            viewBox="0 0 512 512"
            aria-hidden
          >
            <path
              d="M256 116 368 256 256 396 144 256Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="14"
            />
            <path d="M256 222 290 256 256 290 222 256Z" fill="currentColor" />
          </svg>

          <p className="mt-5 text-[11px] tracking-[0.45em] text-gold uppercase">
            {promo.eyebrow}
          </p>
          <h2
            id="promo-title"
            className="mt-3 font-serif text-2xl font-bold text-cream sm:text-[1.7rem]"
          >
            {promo.title}
          </h2>
          <p className="mt-3 text-sm leading-8 text-muted">{promo.lead}</p>

          <div className="mt-7 rounded-2xl border border-gold/30 bg-gold/[0.07] px-5 py-5">
            <p className="font-serif text-base font-semibold text-gold-soft sm:text-lg">
              {promo.highlight}
            </p>
            <p className="mt-2 text-xs tracking-wider text-cream/70">
              {promo.highlightNote}
            </p>
          </div>

          <p className="mt-5 text-xs leading-6 text-muted">
            {promo.footnote}
          </p>

          <div data-cta="popup" className="mt-7 flex flex-col gap-2.5">
            <a
              href={site.phoneHref}
              onClick={() => close()}
              className="flex items-center justify-center gap-2.5 rounded-full bg-gold px-6 py-3.5 text-base font-bold text-ink transition-colors hover:bg-gold-soft"
            >
              <svg
                className="size-5 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M6.6 2h3.2l1.6 4-2 1.4a12 12 0 0 0 5.2 5.2l1.4-2 4 1.6v3.2a2 2 0 0 1-2.2 2A17.8 17.8 0 0 1 4.6 4.2 2 2 0 0 1 6.6 2Z" />
              </svg>
              {site.phone}
            </a>
            <a
              href={site.kakaoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => close()}
              className="flex items-center justify-center gap-2.5 rounded-full bg-[#fee500] px-6 py-3.5 text-base font-bold text-[#191600] transition-opacity hover:opacity-90"
            >
              <svg
                className="size-5 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M12 3C6.9 3 2.8 6.2 2.8 10.2c0 2.6 1.7 4.8 4.3 6.1l-1 3.6c-.1.3.2.6.5.4l4.3-2.8c.4 0 .7.1 1.1.1 5.1 0 9.2-3.2 9.2-7.4S17.1 3 12 3Z" />
              </svg>
              {promo.kakao}
            </a>
          </div>
        </div>

        <div
          className="animate-dialog-part relative flex border-t border-line/70 text-xs"
          style={{ animationDelay: closing ? "0ms" : "170ms" }}
        >
          <button
            type="button"
            onClick={() => close(true)}
            className="flex-1 py-4 text-muted transition-colors hover:text-cream"
          >
            {promo.hideToday}
          </button>
          <span className="w-px bg-line/70" aria-hidden />
          <button
            type="button"
            onClick={() => close()}
            className="flex-1 py-4 text-muted transition-colors hover:text-cream"
          >
            {promo.close}
          </button>
        </div>
      </div>
    </div>
  );
}
