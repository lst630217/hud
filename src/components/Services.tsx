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
        <div className="relative mt-14 overflow-hidden rounded-2xl border border-line">
          <div className="relative aspect-21/9 min-h-56">
            <Image
              src={images.pickup.src}
              alt={images.pickup.alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(7,7,10,0.92),rgba(7,7,10,0.45))]" />
          </div>
          <div className="absolute inset-0 flex flex-col justify-center gap-3 p-7 sm:p-10">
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
              className="mt-2 w-fit rounded-full border border-gold px-5 py-2.5 text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              픽업 요청하기
            </a>
          </div>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 90}>
            <article className="flex h-full flex-col rounded-2xl border border-line bg-ink-card p-7">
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
