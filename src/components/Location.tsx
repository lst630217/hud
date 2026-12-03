import Image from "next/image";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";
import type { Dictionary } from "@/lib/i18n";
import { smsHref } from "@/lib/sms";
import { site } from "@/lib/site";

/**
 * 지도 서비스 링크 — 주소를 그대로 검색어로 넘깁니다.
 *
 * 앞의 둘은 한국어 고유명사이고 일본어·중국어 페이지에도 그대로
 * 나갑니다. lang 으로 밝혀 두지 않으면 구글이 그 페이지의 주 언어를
 * 판정할 때 이 한글을 그 언어의 본문으로 셉니다.
 */
const query = encodeURIComponent(site.address);
const MAP_LINKS = [
  {
    label: "네이버 지도",
    lang: "ko",
    href: `https://map.naver.com/p/search/${query}`,
  },
  { label: "카카오맵", lang: "ko", href: `https://map.kakao.com/?q=${query}` },
  {
    label: "Google Maps",
    href: `https://www.google.com/maps/search/?api=1&query=${query}`,
  },
] as const;

/**
 * 구글맵 임베드.
 *
 * API 키가 필요 없는 `output=embed` 방식입니다. Maps Embed API 로 바꾸려면
 * 키를 발급받아 `https://www.google.com/maps/embed/v1/place?key=...` 로
 * 교체하면 되지만, 이 사이트 규모에서는 키 관리 비용이 더 큽니다.
 *
 * `loading="lazy"` 로 스크롤이 가까워질 때 불러옵니다. 첫 화면 성능과
 * 구글 스크립트 로딩을 뒤로 미루기 위한 것입니다.
 */
function mapSrc(hl: string) {
  return `https://maps.google.com/maps?q=${query}&z=17&hl=${hl}&output=embed`;
}

export default function Location({ d }: { d: Dictionary }) {
  const t = d.location;

  return (
    <Section id="location" tone="soft">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        align="left"
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <div className="relative h-72 overflow-hidden rounded-2xl border border-line lg:h-full lg:min-h-80">
            <Image
              src={images.location.src}
              alt={`${d.brand.seoName} — ${t.title}`}
              width={images.location.width}
              height={images.location.height}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,7,10,0.9),rgba(7,7,10,0.25))]" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="font-serif text-lg text-cream">{d.brand.seoName}</p>
              <p className="mt-2 text-xs leading-7 text-cream/70">
                <span lang="ko">{site.address}</span>
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="rounded-2xl border border-line bg-ink-card p-7 sm:p-9">
            <dl className="space-y-6">
              <div>
                <dt className="text-xs tracking-[0.3em] text-gold uppercase">
                  {t.areaLabel}
                </dt>
                <dd className="mt-2 text-sm leading-8 text-cream">
                  <span lang="ko">{site.address}</span>
                  <span className="mt-1 block text-muted">{t.areaNote}</span>
                </dd>

                {/* 주소는 번역하지 않으므로 지도 링크도 언어 공통입니다. */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {MAP_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      lang={"lang" in link ? link.lang : undefined}
                      className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-xs whitespace-nowrap text-cream/85 transition-colors hover:border-gold hover:text-gold"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <dt className="text-xs tracking-[0.3em] text-gold uppercase">
                  {t.pickupLabel}
                </dt>
                <dd className="mt-2 text-sm leading-8 text-cream">
                  {t.pickupBody}
                  <span className="mt-1 block text-muted">{t.pickupNote}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.3em] text-gold uppercase">
                  {t.hoursLabel}
                </dt>
                <dd className="mt-2 text-sm leading-8 text-cream">
                  {site.hours} · {t.hoursNote}
                </dd>
              </div>
            </dl>

            <div data-cta="location" className="mt-8 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={site.phoneHref}
                className="flex-1 rounded-full bg-gold px-5 py-3.5 text-center text-sm font-bold text-ink transition-colors hover:bg-gold-soft"
              >
                {t.ctaCall}
              </a>
              <a
                href={site.kakaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full bg-[#fee500] px-5 py-3.5 text-center text-sm font-bold text-[#191600] transition-opacity hover:opacity-90"
              >
                {t.ctaKakao}
              </a>
            </div>

            {/**
             * 문자 버튼은 아래 한 줄을 통째로 씁니다. 전화·카톡과 셋이
             * 나란히 서면 일본어 라벨에서 320px 가로넘침이 납니다.
             * 문자 앱이 없는 데스크탑에서는 숨깁니다.
             */}
            <a
              /* 위 data-cta 상자 밖에 있습니다(일본어 라벨 가로넘침 때문).
                 자리 표시를 링크에 직접 답니다. */
              data-cta="location"
              href={smsHref(d.contact.smsBody)}
              className="mt-2.5 block rounded-full border border-line px-5 py-3.5 text-center text-sm font-bold text-cream/85 transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              {d.contact.smsCta}
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal delay={220}>
        <div className="mt-8 overflow-hidden rounded-2xl border border-line">
          <iframe
            src={mapSrc(t.mapHl)}
            title={t.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[20rem] w-full border-0 sm:h-[24rem] lg:h-[26rem]"
          />
        </div>
      </Reveal>
    </Section>
  );
}
