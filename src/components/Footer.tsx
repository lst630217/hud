import { footerKeywords, nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="pb-cta border-t border-line bg-ink lg:pb-0">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="font-serif text-2xl font-bold text-cream">
              {site.seoName}
            </p>
            <p className="mt-3 text-sm leading-7 whitespace-pre-line text-muted">
              {site.tagline}
            </p>
            <p className="mt-2 text-sm leading-7 text-muted">
              해운대 룸싸롱 · 부산 룸싸롱 · 마린시티 프라이빗 룸
            </p>

            <dl className="mt-6 space-y-1.5 text-xs leading-6 text-muted">
              <div className="flex gap-2">
                <dt className="text-cream/60">주소</dt>
                <dd>{site.address}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-cream/60">대표</dt>
                <dd>{site.owner}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-cream/60">연락처</dt>
                <dd>
                  <a href={site.phoneHref} className="hover:text-gold">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-cream/60">영업시간</dt>
                <dd>
                  {site.hours} ({site.hoursNote})
                </dd>
              </div>
            </dl>
          </div>

          <nav aria-label="푸터 메뉴">
            <p className="text-xs tracking-[0.3em] text-gold uppercase">Menu</p>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-cream/80 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <ul className="mt-12 flex flex-wrap gap-x-3 gap-y-2 border-t border-line pt-8 text-[11px] text-muted/70">
          {footerKeywords.map((keyword) => (
            <li key={keyword}>{keyword}</li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-2 text-[11px] text-muted/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {site.seoName}. All rights reserved.
          </p>
          <p>
            19세 미만 청소년은 출입할 수 없습니다. 건전한 주류 문화를 위해
            과도한 음주를 삼가 주세요.
          </p>
        </div>
      </div>
    </footer>
  );
}
