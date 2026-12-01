import Image from "next/image";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";
import type { Dictionary } from "@/lib/i18n";

export default function Reasons({ d }: { d: Dictionary }) {
  const t = d.reasons;

  return (
    <Section id="reasons">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <Reveal>
        {/* 모바일에서는 글자를 이미지 아래로 내려 가독성을 지킵니다. */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-line sm:relative sm:mt-14">
          <div className="relative aspect-16/10 sm:aspect-21/9">
            <Image
              src={images.welcome.src}
              alt={`${d.brand.seoName} — ${t.banner.title}`}
              width={images.welcome.width}
              height={images.welcome.height}
              sizes="(min-width: 1024px) 70vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,7,10,0.95),rgba(7,7,10,0.15))] sm:bg-[linear-gradient(to_right,rgba(7,7,10,0.94),rgba(7,7,10,0.35)_60%,transparent)]" />
          </div>

          <div className="flex flex-col gap-3 bg-ink-card p-6 sm:absolute sm:inset-y-0 sm:left-0 sm:max-w-md sm:justify-center sm:bg-transparent sm:p-10">
            <p className="text-xs tracking-[0.3em] text-gold uppercase">
              {t.banner.eyebrow}
            </p>
            <p className="font-serif text-xl leading-snug font-semibold text-cream sm:text-2xl">
              {t.banner.title}
            </p>
            <p className="text-sm leading-7 text-cream/75">{t.banner.body}</p>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-8 sm:grid-cols-2">
        {t.items.map((reason, i) => (
          <Reveal key={reason.title} delay={i * 90}>
            <article className="h-full bg-ink-card p-7 sm:p-9">
              <div className="flex items-start gap-4">
                <span
                  className="mt-1 size-1.5 shrink-0 rounded-full bg-gold"
                  aria-hidden
                />
                <div>
                  <h3 className="font-serif text-lg font-semibold text-cream sm:text-xl">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {reason.body}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
