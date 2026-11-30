import Image from "next/image";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function Location({ d }: { d: Dictionary }) {
  const t = d.location;

  return (
    <Section id="location" tone="soft">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <div className="relative h-72 overflow-hidden rounded-2xl border border-line lg:h-full lg:min-h-80">
            <Image
              src={images.location.src}
              alt={`${d.brand.seoName} — ${t.title}`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,7,10,0.9),rgba(7,7,10,0.25))]" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="font-serif text-lg text-cream">{d.brand.seoName}</p>
              <p className="mt-2 text-xs leading-6 text-cream/70">{t.area}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="rounded-2xl border border-line bg-ink-card p-7 sm:p-9">
            <dl className="space-y-6">
              <div>
                <dt className="text-xs tracking-[0.3em] text-gold uppercase">{t.areaLabel}</dt>
                <dd className="mt-2 text-sm leading-7 text-cream">
                  {t.area}
                  <span className="mt-1 block text-muted">{t.areaNote}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.3em] text-gold uppercase">{t.pickupLabel}</dt>
                <dd className="mt-2 text-sm leading-7 text-cream">
                  {t.pickupBody}
                  <span className="mt-1 block text-muted">{t.pickupNote}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.3em] text-gold uppercase">{t.hoursLabel}</dt>
                <dd className="mt-2 text-sm leading-7 text-cream">
                  {site.hours} · {t.hoursNote}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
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
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
