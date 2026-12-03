"use client";

import { KakaoIcon, PhoneIcon } from "@/components/icons";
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
  /**
   * 가로 메뉴를 어느 폭부터 펼칠지.
   *
   * 라벨이 긴 일본어·중국어는 1280px(xl) 부터라야 버튼이 눌리지
   * 않습니다. 한국어는 라벨이 짧아 1024px 에서도 들어가는데, 세 언어를
   * 같이 묶어 두는 바람에 **1024~1279px 한국어 화면에서 메뉴 다섯 개가
   * 통째로 사라지고** 햄버거만 남아 있었습니다.
   */
  const wide = d.locale === "ko";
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
        {/* 로고는 상호와 라틴 표기 두 조각으로 나뉘어 있어, 읽어 주는
            기계에는 "해운대 고구려 HAEUNDAE" 로만 들립니다. 어디로 가는
            링크인지 밝혀 둡니다. */}
        <a
          href={`${home}#top`}
          aria-label={`${d.brand.seoName} ${d.header.home}`}
          className="flex min-h-11 shrink-0 items-baseline gap-2 whitespace-nowrap"
        >
          <span className="font-serif text-xl font-bold tracking-tight text-cream sm:text-2xl">
            {d.brand.name}
          </span>
          <span className="hidden text-[11px] tracking-[0.3em] text-gold uppercase sm:inline">
            {d.brand.latin}
          </span>
        </a>

        <nav
          className={`hidden min-w-0 items-center gap-3 2xl:gap-6 xl:gap-4 ${
            wide ? "lg:flex" : "xl:flex"
          }`}
        >
          {d.nav.map((item) => (
            <a
              key={item.href}
              href={`${home}${item.href}`}
              /* 1024px 은 태블릿도 쓰는 폭이라 손가락이 닿습니다.
                 글자 높이(28px)만으로는 누를 자리가 모자랍니다. */
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm whitespace-nowrap text-cream/80 transition-colors hover:text-gold"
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
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#fee500] p-3 text-sm font-bold whitespace-nowrap text-[#191600] transition-opacity hover:opacity-90 sm:px-4 sm:py-3 xl:gap-2 xl:px-5 xl:py-3 xl:text-base"
          >
            <KakaoIcon className="size-5 shrink-0" />
            <span className="sr-only xl:not-sr-only">{d.header.kakao}</span>
          </a>
          <a
            href={site.phoneHref}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold bg-gold/10 p-3 text-sm font-bold whitespace-nowrap text-gold transition-colors hover:bg-gold hover:text-ink sm:px-4 sm:py-3 xl:gap-2 xl:px-5 xl:py-3 xl:text-base"
          >
            <PhoneIcon className="size-5 shrink-0" />
            <span className="sr-only sm:not-sr-only">{site.phone}</span>
          </a>

          {/* 최우측 — 언어 선택 */}
          <LanguageSelect
            current={d.locale as Locale}
            label={d.header.language}
            className="hidden md:block"
          />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? d.header.closeMenu : d.header.openMenu}
            className={`flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-cream ${
              wide ? "lg:hidden" : "xl:hidden"
            }`}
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

      {/* 위 data-cta="header" 상자의 형제라 자리 표시가 따로 필요합니다.
          모바일 메뉴의 전화·카톡은 전환이 가장 많이 나는 자리입니다. */}
      {open ? (
        <div
          id="mobile-nav"
          data-cta="header-mobile"
          /* 가로 모드(740x360 같은)에서는 메뉴가 화면보다 길어 아래쪽
             항목에 닿을 수 없었습니다. 헤더를 뺀 높이로 묶고 안에서
             스크롤하게 둡니다. overscroll-contain 은 끝에 닿았을 때
             뒤 본문이 따라 밀리지 않게 합니다. */
          className={`max-h-[calc(100dvh-var(--header-h))] overflow-y-auto overscroll-contain border-t border-line bg-ink ${
            wide ? "lg:hidden" : "xl:hidden"
          }`}
        >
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
