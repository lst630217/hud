import Image from "next/image";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";
import { services, site } from "@/lib/site";

export default function Services() {
  return (
    <Section id="service" tone="soft">
      <SectionHeading
        eyebrow="Service"
        title="서비스"
        description="방문부터 마무리까지 불편함이 없도록 준비해 둔 것들입니다."
      />

      <Reveal>
        {/**
         * 모바일에서는 이미지 위에 글자를 얹지 않고 세로로 쌓습니다.
         * 좁은 화면에서 21:9 배너에 문단과 버튼을 겹치면 글자가 넘칩니다.
         */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-line sm:relative sm:mt-14">
          <div className="relative aspect-16/10 sm:aspect-21/9 sm:min-h-56">
            <Image
              src={images.pickup.src}
              alt={images.pickup.alt}
              fill
              sizes="(min-width: 1024px) 70vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,7,10,0.95),rgba(7,7,10,0.2))] sm:bg-[linear-gradient(to_right,rgba(7,7,10,0.92),rgba(7,7,10,0.45))]" />
          </div>

          <div className="flex flex-col gap-3 bg-ink-card p-6 sm:absolute sm:inset-0 sm:justify-center sm:bg-transparent sm:p-10">
            <p className="text-xs tracking-[0.3em] text-gold uppercase">
              Free pickup
            </p>
            <p className="max-w-md font-serif text-xl leading-snug font-semibold text-cream sm:text-2xl">
              부산 전 지역 무료 픽업
            </p>
            <p className="max-w-md text-sm leading-7 text-cream/75">
              출발지만 알려주시면 기사님이 모시러 갑니다. 예약 시 함께 말씀해
              주세요.
            </p>
            <a
              href={site.phoneHref}
              className="mt-2 w-full rounded-full border border-gold px-5 py-3 text-center text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-ink sm:w-fit sm:py-2.5"
            >
              픽업 요청하기
            </a>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 90}>
            <article className="flex h-full flex-col rounded-2xl border border-line bg-ink-card p-6 sm:p-7">
              <span className="font-serif text-2xl text-gold/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-cream">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                {service.body}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
