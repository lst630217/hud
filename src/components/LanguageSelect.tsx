"use client";

import { useEffect, useRef, useState } from "react";
import {
  LOCALES,
  getDictionary,
  localePath,
  type Locale,
} from "@/lib/i18n";

/**
 * 언어 선택 드롭다운 (헤더 최우측).
 *
 * 각 언어가 독립 URL 이라 항목은 전부 `<a>` 입니다. 크롤러가 그대로 따라가고,
 * 자바스크립트가 꺼져 있어도 패널만 안 열릴 뿐 링크 자체는 살아 있습니다.
 */
export default function LanguageSelect({
  current,
  label,
  className,
}: {
  current: Locale;
  label: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className={`relative ${className ?? ""}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={label}
        className={`flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors sm:px-3.5 ${
          open
            ? "border-gold/70 bg-gold/15 text-gold"
            : "border-line bg-ink/40 text-cream/85 hover:border-gold/60 hover:text-gold"
        }`}
      >
        <svg
          className="size-4 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18Z" />
        </svg>
        <span className="hidden lg:inline">{getDictionary(current).label}</span>
        <svg
          className={`size-3.5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open ? (
        <ul className="absolute right-0 z-50 mt-2 w-36 overflow-hidden rounded-2xl border border-line bg-ink-card shadow-[0_20px_50px_-12px_rgba(0,0,0,0.9)]">
          {LOCALES.map((locale) => {
            const d = getDictionary(locale);
            const active = locale === current;
            return (
              <li key={locale}>
                <a
                  href={localePath(locale)}
                  hrefLang={d.htmlLang}
                  // 라벨 글자의 언어. LanguageSwitcher 주석 참고.
                  lang={d.htmlLang}
                  aria-current={active ? "true" : undefined}
                  className={`flex items-center justify-between gap-2 px-4 py-3 text-sm transition-colors ${
                    active
                      ? "bg-gold/10 font-semibold text-gold"
                      : "text-cream/85 hover:bg-ink-soft hover:text-cream"
                  }`}
                >
                  {d.label}
                  {active ? (
                    <svg
                      className="size-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="m20 6-11 11-5-5" />
                    </svg>
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
