import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function Footer({ d }: { d: Dictionary }) {
  const t = d.footer;
  /** 헤더와 같은 이유로 절대 경로로 적습니다. Header.tsx 의 주석 참고. */
  const home = localePath(d.locale as Locale);

  return (
    <footer className="border-t border-line bg-ink">
      {/* 플로팅 버튼 자리는 푸터 전체가 비켜야 합니다. 안쪽 몇 군데만
          비키면 연락처·영업시간·키워드 줄이 그대로 가립니다 —
          360px 에서 "PM 18:00 ~ AM 05:00" 이 40px 가려져 있었습니다. */}
      {/**
       * 아래 여백이 큽니다. **플로팅 버튼 띠보다 아래로 내려야 합니다.**
       *
       * 문서 맨 아래라 스크롤이 더 내려가지 않아, 여기 글은 버튼에
       * 영구히 깔립니다. 실측으로 19세 고지가 320~1280px 전 구간에서
       * 219~1292px² 가렸습니다.
       *
       * 한때 이 줄에 우측 여백을 줘서 피했는데 그 줄만 기울어
       * 보입니다. 글 폭을 줄이지 않고 아래로 보내는 쪽을 씁니다.
       *
       * 버튼 띠의 위쪽 끝이 화면 아래에서 159px(좁은 화면) /
       * 190px(640px 이상) 입니다. 여유를 두어 176px / 208px 입니다.
       */}
      <div className="container-page pt-14 pb-44 sm:pb-52">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="font-serif text-2xl font-bold text-cream">
              {d.brand.seoName}
            </p>
            <p className="mt-3 text-sm leading-8 whitespace-pre-line text-muted">
              {t.tagline}
            </p>
            <p className="mt-2 text-sm leading-8 text-muted">{t.keywordLine}</p>

            {/* 네 행 모두 min-h-11 로 통일합니다. 연락처 행만 링크가
                44px 이라 나머지 28px 와 16px 차가 났습니다. */}
            <dl className="mt-6 space-y-1.5 text-xs leading-7 text-muted">
              <div className="flex min-h-11 items-center gap-2">
                <dt className="shrink-0 text-cream/60">{t.areaLabel}</dt>
                <dd lang="ko">{site.address}</dd>
              </div>
              <div className="flex min-h-11 items-center gap-2">
                <dt className="text-cream/60">{t.ownerLabel}</dt>
                <dd lang="ko">{site.owner}</dd>
              </div>
              {/* 이 행만 링크가 min-h-11 이라 44px 입니다. 나머지는 28px
                  이고 기본 정렬이 normal 이라 라벨이 위로 붙어 글자
                  중심이 8px 어긋나 있었습니다. 가운데로 맞춥니다. */}
              <div className="flex min-h-11 items-center gap-2">
                <dt className="text-cream/60">{t.phoneLabel}</dt>
                <dd>
                  <a
                    data-cta="footer"
                    href={site.phoneHref}
                    className="inline-flex min-h-11 items-center hover:text-gold"
                  >
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="flex min-h-11 items-center gap-2">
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
                    href={`${home}${item.href}`}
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

        {/**
         * 선은 폭을 꽉 채우고, 글만 읽기 좋은 폭으로 둡니다.
         *
         * 전에는 border-t 가 글 문단에 직접 붙어 있었습니다. 그 문단이
         * max-w-3xl 이라 선도 거기서 끊겼는데, 위의 두 칸과 아래 두 줄은
         * 폭을 꽉 채우고 있어서 **풋터 가운데만 잘려 보였습니다.**
         * 읽기 좋은 글 폭(한 줄 70~80자)은 유지해야 하므로, 선을 바깥
         * 상자로 옮겨 둘을 떼어 놓습니다.
         */}
        <div className="mt-12 border-t border-line pt-8">
          <p className="max-w-3xl text-xs leading-7 text-muted">{t.summary}</p>
        </div>

        <div /* 투명도를 빼고 제 색을 씁니다. muted/70 은 13px 에서 명암비가
             3.81:1 이라 WCAG AA 기준(4.5:1)에 못 미칩니다. */
          /**
           * 여기도 오른쪽을 비워 두지 않습니다.
           *
           * 문서 맨 아래라 스크롤이 더 내려가지 않아서 이 두 줄만은
           * 버튼 아래에 영구히 깔립니다. 그래서 한때 이 줄에 우측
           * 여백을 뒀는데, 그 줄만 기울어 보입니다. 가림은 아래쪽
           * 여백(pb)으로 막습니다 — 글 폭을 줄이지 않고 버튼 띠보다
           * 아래로 내려 보냅니다. 수치는 Footer 래퍼의 pb 주석에
           * 있습니다.
           */
          className="mt-8 flex flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between"
        >
          <p>
            &copy; {d.brand.seoName}. {t.rights}
          </p>
          <p>{t.ageNotice}</p>
        </div>
      </div>
    </footer>
  );
}
