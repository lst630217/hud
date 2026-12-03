import Image from "next/image";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function Services({ d }: { d: Dictionary }) {
  const t = d.services;

  return (
    <Section id="service" tone="soft">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        align="left"
      />

      <Reveal>
        {/* 모바일에서는 이미지 위에 글자를 얹지 않고 세로로 쌓습니다. */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-line sm:relative sm:mt-14">
          <div className="relative aspect-16/10 sm:aspect-21/9 sm:min-h-56">
            <Image
              src={images.pickup.src}
              alt={`${d.brand.seoName} — ${t.banner.title}`}
              width={images.pickup.width}
              height={images.pickup.height}
              sizes="(min-width: 1024px) 70vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,7,10,0.95),rgba(7,7,10,0.2))] sm:bg-[linear-gradient(to_right,rgba(7,7,10,0.92),rgba(7,7,10,0.45))]" />
          </div>

          <div className="flex flex-col gap-3 bg-ink-card p-6 sm:absolute sm:inset-0 sm:justify-center sm:bg-transparent sm:p-10">
            <p className="text-xs tracking-[0.3em] text-gold uppercase">
              {t.banner.eyebrow}
            </p>
            <p className="max-w-md font-serif text-xl leading-snug font-semibold text-cream sm:text-2xl">
              {t.banner.title}
            </p>
            <p className="max-w-md text-sm leading-8 text-cream/75">
              {t.banner.body}
            </p>
            <a
              data-cta="services"
              href={site.phoneHref}
              className="mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-gold px-5 text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-ink sm:w-fit"
            >
              {t.banner.cta}
            </a>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {t.items.map((service, i) => (
          <Reveal key={service.title} delay={i * 90}>
            <article className="flex h-full flex-col rounded-2xl border border-line bg-ink-card p-6 sm:p-7">
              <span className="font-serif text-2xl text-gold/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-cream">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-8 text-muted">
                {service.body}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
