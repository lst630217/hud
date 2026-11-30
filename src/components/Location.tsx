import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/lib/site";

const query = encodeURIComponent(site.address);
const mapLinks = [
  { label: "네이버 지도", href: `https://map.naver.com/p/search/${query}` },
  { label: "카카오맵", href: `https://map.kakao.com/?q=${query}` },
  {
    label: "구글 지도",
    href: `https://www.google.com/maps/search/?api=1&query=${query}`,
  },
] as const;

export default function Location() {
  return (
    <Section id="location" tone="soft">
      <SectionHeading
        eyebrow="Location"
        title="오시는 길"
        description="해운대 마린시티 중심. 부산 전 지역 무료 픽업이 가능하니 출발지만 알려주세요."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-2xl border border-line bg-[radial-gradient(circle_at_50%_40%,#1d1a26_0%,#0c0b11_70%)] lg:h-full">
            {/* 지도 자리 — 카카오/네이버 지도 SDK 또는 iframe으로 교체하세요. */}
            <div className="text-center">
              <span className="font-serif text-4xl text-gold/70" aria-hidden>
                ◈
              </span>
              <p className="mt-4 font-serif text-lg text-cream">{site.name}</p>
              <p className="mt-2 px-6 text-xs leading-6 text-muted">
                {site.address}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="rounded-2xl border border-line bg-ink-card p-7 sm:p-9">
            <dl className="space-y-6">
              <div>
                <dt className="text-xs tracking-[0.3em] text-gold uppercase">
                  Address
                </dt>
                <dd className="mt-2 text-sm leading-7 text-cream">
                  {site.address}
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.3em] text-gold uppercase">
                  Pickup
                </dt>
                <dd className="mt-2 text-sm leading-7 text-cream">
                  부산 전 지역 무료 픽업 · 예약 시 출발 위치를 알려주세요.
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

            <div className="mt-8 flex flex-wrap gap-2.5">
              {mapLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-4 py-2 text-xs text-cream/85 transition-colors hover:border-gold hover:text-gold"
                >
                  {link.label}에서 보기
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
