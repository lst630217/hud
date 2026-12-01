import { LOCALES, getDictionary, localePath, type Locale } from "@/lib/i18n";

/** 언어 전환 — 각 언어가 독립 URL 이라 링크로 이동시킵니다(SEO 에 유리). */
export default function LanguageSwitcher({
  current,
  label,
  className,
}: {
  current: Locale;
  label: string;
  className?: string;
}) {
  return (
    <nav
      aria-label={label}
      className={`flex items-center gap-1 ${className ?? ""}`}
    >
      {LOCALES.map((locale) => {
        const active = locale === current;
        return (
          <a
            key={locale}
            href={localePath(locale)}
            hrefLang={getDictionary(locale).htmlLang}
            aria-current={active ? "true" : undefined}
            className={`inline-flex min-h-11 items-center rounded-full px-3 text-[11px] font-medium transition-colors ${
              active ? "bg-gold/15 text-gold" : "text-cream/55 hover:text-cream"
            }`}
          >
            {getDictionary(locale).label}
          </a>
        );
      })}
    </nav>
  );
}
