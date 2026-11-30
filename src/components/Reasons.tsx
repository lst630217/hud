import Image from "next/image";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";
import { reasons } from "@/lib/site";

export default function Reasons() {
  return (
    <Section id="reasons">
      <SectionHeading
        eyebrow="Why choose us"
        title="고구려를 선택하는 이유"
        description="한 번 오신 분이 다시 찾아주시는 이유는 결국 기본에 있습니다."
      />

      <Reveal>
        {/* 모바일에서는 글자를 이미지 아래로 내려 가독성을 지킵니다. */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-line sm:relative sm:mt-14">
          <div className="relative aspect-16/10 sm:aspect-21/9">
            <Image
              src={images.welcome.src}
              alt={images.welcome.alt}
              fill
              sizes="(min-width: 1024px) 70vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,7,10,0.95),rgba(7,7,10,0.15))] sm:bg-[linear-gradient(to_right,rgba(7,7,10,0.94),rgba(7,7,10,0.35)_60%,transparent)]" />
          </div>

          <div className="flex flex-col gap-3 bg-ink-card p-6 sm:absolute sm:inset-y-0 sm:left-0 sm:max-w-md sm:justify-center sm:bg-transparent sm:p-10">
            <p className="text-xs tracking-[0.3em] text-gold uppercase">
              Welcome
            </p>
            <p className="font-serif text-xl leading-snug font-semibold text-cream sm:text-2xl">
              문 앞에서부터 시작합니다
            </p>
            <p className="text-sm leading-7 text-cream/75">
              도착하시면 바로 룸으로 안내해 드립니다. 입구에서 두리번거리거나
              기다리실 일이 없도록 준비해 두겠습니다.
            </p>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-8 sm:grid-cols-2">
        {reasons.map((reason, i) => (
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
