import Image from "next/image";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export default function Location() {
  return (
    <Section id="location" tone="soft">
      <SectionHeading
        eyebrow="Location"
        title="오시는 길"
        description="해운대 송정에 있습니다. 부산 전 지역 무료 픽업이 가능하니, 출발지만 알려주시면 모시러 갑니다."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <div className="relative h-72 overflow-hidden rounded-2xl border border-line lg:h-full lg:min-h-80">
            <Image
              src={images.location.src}
              alt={images.location.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,7,10,0.9),rgba(7,7,10,0.25))]" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="font-serif text-lg text-cream">{site.seoName}</p>
              <p className="mt-2 text-xs leading-6 text-cream/70">
                {site.area}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="rounded-2xl border border-line bg-ink-card p-7 sm:p-9">
            <dl className="space-y-6">
              <div>
                <dt className="text-xs tracking-[0.3em] text-gold uppercase">
                  Area
                </dt>
                <dd className="mt-2 text-sm leading-7 text-cream">
                  {site.area}
                  <span className="mt-1 block text-muted">
                    {site.locationNote}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.3em] text-gold uppercase">
                  Pickup
                </dt>
                <dd className="mt-2 text-sm leading-7 text-cream">
                  부산 전 지역 무료 픽업 · 예약 시 출발 위치를 알려주세요.
                  <span className="mt-1 block text-muted">
                    기사님이 직접 모시러 가므로 길을 찾으실 필요가 없습니다.
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.3em] text-gold uppercase">
                  Hours
                </dt>
                <dd className="mt-2 text-sm leading-7 text-cream">
                  {site.hours} · {site.hoursNote}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={site.phoneHref}
                className="flex-1 rounded-full bg-gold px-5 py-3.5 text-center text-sm font-bold text-ink transition-colors hover:bg-gold-soft"
              >
                전화로 위치 안내받기
              </a>
              <a
                href={site.kakaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full bg-[#fee500] px-5 py-3.5 text-center text-sm font-bold text-[#191600] transition-opacity hover:opacity-90"
              >
                카톡으로 문의
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
