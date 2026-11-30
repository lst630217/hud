import Image from "next/image";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";
import { drinks, site } from "@/lib/site";

export default function Menu() {
  return (
    <Section id="menu" tone="soft">
      <SectionHeading
        eyebrow="Drink list"
        title="주류안내"
        description="기본 세팅부터 프리미엄 라인까지 준비되어 있습니다. 세팅 금액은 자리 구성에 따라 달라지므로 전화 상담으로 정확하게 안내드립니다."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <Reveal>
          <div className="relative aspect-3/2 overflow-hidden rounded-2xl border border-line">
            <Image
              src={images.drinks.src}
              alt={images.drinks.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          </div>
        </Reveal>

        <div className="overflow-hidden rounded-2xl border border-line bg-ink-card">
          <ul>
            {drinks.map((drink, i) => (
              <Reveal key={drink.name} delay={i * 80}>
                <li className="flex flex-wrap items-center justify-between gap-3 border-b border-line/70 px-6 py-6 last:border-b-0 sm:px-8">
                  <div className="flex items-center gap-4">
                    <span className="rounded-full border border-gold/40 px-3 py-1 text-[11px] tracking-wider text-gold">
                      {drink.note}
                    </span>
                    <span className="font-serif text-lg text-cream sm:text-xl">
                      {drink.name}
                    </span>
                  </div>
                  <span className="text-sm text-muted">{drink.price}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <Reveal delay={400}>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gold/30 bg-gold/5 px-6 py-6 sm:px-8">
          <p className="text-sm leading-7 text-cream/85">
            정품 주류만 사용하며, 세팅 전 개봉을 직접 확인하실 수 있습니다.
            <br className="hidden sm:block" />
            원하시는 주류가 목록에 없다면 미리 말씀해 주세요.
          </p>
          <a
            href={site.phoneHref}
            className="rounded-full bg-gold px-6 py-3 text-sm font-bold whitespace-nowrap text-ink transition-colors hover:bg-gold-soft"
          >
            세팅 금액 문의
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
