import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import type { Dictionary, Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function Footer({ d }: { d: Dictionary }) {
  const t = d.footer;

  return (
    <footer className="border-t border-line bg-ink">
      <div className="container-page pt-14 pb-24 sm:pb-28">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="font-serif text-2xl font-bold text-cream">
              {d.brand.seoName}
            </p>
            <p className="mt-3 text-sm leading-8 whitespace-pre-line text-muted">
              {t.tagline}
            </p>
            <p className="mt-2 text-sm leading-8 text-muted">{t.keywordLine}</p>

            <dl className="mt-6 space-y-1.5 text-xs leading-7 text-muted">
              <div className="flex gap-2">
                <dt className="shrink-0 text-cream/60">{t.areaLabel}</dt>
                <dd>{site.address}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-cream/60">{t.ownerLabel}</dt>
                <dd>{site.owner}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-cream/60">{t.phoneLabel}</dt>
                <dd>
                  <a
                    href={site.phoneHref}
                    className="inline-flex min-h-11 items-center hover:text-gold"
                  >
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-cream/60">{t.hoursLabel}</dt>
                <dd>
                  {site.hours} ({d.location.hoursNote})
                </dd>
              </div>
            </dl>

            <LanguageSwitcher
              current={d.locale as Locale}
              label={d.header.language}
              className="mt-6 -ml-2.5"
            />
          </div>

          <nav aria-label={t.menuAria}>
            <p className="text-xs tracking-[0.3em] text-gold uppercase">
              {t.menuLabel}
            </p>
            <ul className="mt-5 space-y-3">
              {d.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 min-w-11 items-center text-sm text-cream/80 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              {/**
               * 문의 게시판은 한국어 전용입니다. 일본어·중국어 페이지에서
               * 링크를 걸면 눌렀을 때 읽을 수 없는 글만 나옵니다.
               */}
              {d.locale === "ko" ? (
                <li>
                  <Link
                    href="/qna"
                    className="inline-flex min-h-11 min-w-11 items-center text-sm text-cream/80 transition-colors hover:text-gold"
                  >
                    문의 게시판
                  </Link>
                </li>
              ) : null}
            </ul>
          </nav>
        </div>

        <p className="mt-12 max-w-3xl border-t border-line pt-8 text-xs leading-7 text-muted">
          {t.summary}
        </p>

        <div className="mt-8 flex flex-col gap-2 text-xs text-muted/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {d.brand.seoName}. {t.rights}
          </p>
          <p>{t.ageNotice}</p>
        </div>
      </div>
    </footer>
  );
}
