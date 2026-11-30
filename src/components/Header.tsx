"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export default function Header() {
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
      <div className="container-page flex h-16 items-center justify-between sm:h-20">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-serif text-xl font-bold tracking-tight text-cream sm:text-2xl">
            {site.name}
          </span>
          <span className="hidden text-[11px] tracking-[0.3em] text-gold uppercase sm:inline">
            Haeundae
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-cream/80 transition-colors hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-[#fee500] px-4 py-2 text-xs font-bold text-[#191600] transition-opacity hover:opacity-90 sm:inline-block"
          >
            카톡문의
          </a>
          <a
            href={site.phoneHref}
            className="hidden rounded-full border border-gold px-4 py-2 text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-ink md:inline-block"
          >
            {site.phone}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            className="flex size-10 items-center justify-center rounded-full border border-line text-cream lg:hidden"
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
        <div id="mobile-nav" className="border-t border-line bg-ink lg:hidden">
          <nav className="container-page flex flex-col py-2">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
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
                전화 예약
              </a>
              <a
                href={site.kakaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full bg-[#fee500] py-3 text-center text-sm font-bold text-[#191600]"
              >
                카톡문의
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
