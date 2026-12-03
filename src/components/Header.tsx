"use client";

import { useEffect, useState } from "react";
import LanguageSelect from "@/components/LanguageSelect";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function Header({ d }: { d: Dictionary }) {
  /**
   * 메뉴는 **절대 경로 + 앵커** 로 적습니다 (`/#about`, `/ja#about`).
   *
   * 예전에는 `#about` 처럼 앵커만 적었습니다. 홈에서는 멀쩡했지만,
   * 같은 헤더를 쓰는 게시판(/qna, /qna/<글>)에는 그런 id 가 없어
   * 메뉴 다섯 개와 로고가 전부 아무 데도 가지 않는 링크였습니다.
   * 색인된 주소 대부분이 게시판 글이라, 순위를 받아야 하는 홈으로
   * 신호를 전혀 보내지 못하고 있었습니다.
   *
   * 절대 경로로 적으면 홈에서든 게시판에서든 같은 링크 하나로
   * 동작합니다. 홈에서의 부드러운 이동은 SmoothScroll 이 같은
   * 경로인 것을 보고 가로채 줍니다.
   */
  const home = localePath(d.locale as Locale);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 모바일 메뉴가 열려 있는 동안 배경 스크롤을 잠금
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-line bg-ink/95 backdrop-blur"
          : "border-b border-transparent"
      }`}
    >
      {/**
        * 헤더는 본문 컨테이너(72rem)보다 넓게 씁니다.
        * 일본어·중국어는 메뉴 라벨이 길어 72rem 안에서는 1~2px 차이로
        * 버튼이 눌리며 전화번호가 두 줄로 접힙니다.
        */}
      <div
        data-cta="header"
        className="container-page flex h-16 items-center justify-between sm:h-20 lg:h-24 xl:max-w-[82rem] 2xl:max-w-[90rem]"
      >
        <a
          href={`${home}#top`}
          className="flex min-h-11 shrink-0 items-baseline gap-2 whitespace-nowrap"
        >
          <span className="font-serif text-xl font-bold tracking-tight text-cream sm:text-2xl">
            {d.brand.name}
          </span>
          <span className="hidden text-[11px] tracking-[0.3em] text-gold uppercase sm:inline">
            {d.brand.latin}
          </span>
        </a>

        <nav className="hidden min-w-0 items-center gap-4 xl:flex 2xl:gap-6">
          {d.nav.map((item) => (
            <a
              key={item.href}
              href={`${home}${item.href}`}
              className="text-sm whitespace-nowrap text-cream/80 transition-colors hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <a
            href={site.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#fee500] p-3 text-sm font-bold whitespace-nowrap text-[#191600] transition-opacity hover:opacity-90 sm:px-4 sm:py-2.5 xl:gap-2 xl:px-5 xl:py-3 xl:text-base"
          >
            <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 3C6.9 3 2.8 6.2 2.8 10.2c0 2.6 1.7 4.8 4.3 6.1l-1 3.6c-.1.3.2.6.5.4l4.3-2.8c.4 0 .7.1 1.1.1 5.1 0 9.2-3.2 9.2-7.4S17.1 3 12 3Z" />
            </svg>
            <span className="sr-only xl:not-sr-only">{d.header.kakao}</span>
          </a>
          <a
            href={site.phoneHref}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold bg-gold/10 p-3 text-sm font-bold whitespace-nowrap text-gold transition-colors hover:bg-gold hover:text-ink sm:px-4 sm:py-2.5 xl:gap-2 xl:px-5 xl:py-3 xl:text-base"
          >
            <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M6.6 2h3.2l1.6 4-2 1.4a12 12 0 0 0 5.2 5.2l1.4-2 4 1.6v3.2a2 2 0 0 1-2.2 2A17.8 17.8 0 0 1 4.6 4.2 2 2 0 0 1 6.6 2Z" />
            </svg>
            <span className="sr-only sm:not-sr-only">{site.phone}</span>
          </a>

          {/* 최우측 — 언어 선택 */}
          <LanguageSelect
            current={d.locale as Locale}
            label={d.header.language}
            className="hidden sm:block"
          />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? d.header.closeMenu : d.header.openMenu}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-cream xl:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute inset-x-0 top-0 h-px bg-current transition-transform ${
                  open ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute inset-x-0 top-1.5 h-px bg-current transition-opacity ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute inset-x-0 top-3 h-px bg-current transition-transform ${
                  open ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-ink xl:hidden">
          <nav className="container-page flex flex-col py-2">
            {d.nav.map((item) => (
              <a
                key={item.href}
                href={`${home}${item.href}`}
                onClick={() => setOpen(false)}
                className="border-b border-line/60 py-4 text-sm text-cream/90 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <div className="flex gap-2 py-4">
              <a
                href={site.phoneHref}
                className="flex-1 rounded-full border border-gold py-3 text-center text-sm font-semibold text-gold"
              >
                {d.header.mobileCall}
              </a>
              <a
                href={site.kakaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full bg-[#fee500] py-3 text-center text-sm font-bold text-[#191600]"
              >
                {d.header.kakao}
              </a>
            </div>
            <LanguageSwitcher
              current={d.locale as Locale}
              label={d.header.language}
              className="-ml-2.5 pb-4"
            />
          </nav>
        </div>
      ) : null}
    </header>
  );
}
