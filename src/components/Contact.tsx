import Image from "next/image";
import InquiryForm from "@/components/InquiryForm";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export default function Contact() {
  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="문의 · 예약"
        description="전화 한 통이면 가장 빠릅니다. 통화가 어려운 시간이라면 아래 폼이나 카카오톡으로 남겨주세요."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <div className="flex h-full flex-col gap-4">
            <div className="relative aspect-3/2 overflow-hidden rounded-2xl border border-line">
              <Image
                src={images.serving.src}
                alt={images.serving.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            </div>

            <a
              href={site.phoneHref}
              className="rounded-2xl border border-gold/40 bg-gold/5 p-7 transition-colors hover:bg-gold/10"
            >
              <p className="text-xs tracking-[0.3em] text-gold uppercase">
                Call
              </p>
              <p className="mt-3 font-serif text-2xl font-bold text-cream sm:text-3xl">
                {site.phone}
              </p>
              <p className="mt-2 text-xs text-muted">
                영업시간 내 24시간 상담 가능
              </p>
            </a>

            <a
              href={site.kakaoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-line bg-ink-card p-7 transition-colors hover:border-gold/50"
            >
              <p className="text-xs tracking-[0.3em] text-gold uppercase">
                Kakao
              </p>
              <p className="mt-3 font-serif text-xl font-semibold text-cream">
                카카오톡 오픈채팅 문의
              </p>
              <p className="mt-2 text-xs text-muted">
                비공개로 편하게 문의하실 수 있습니다
              </p>
            </a>

            <div className="rounded-2xl border border-line bg-ink-card p-7">
              <p className="text-xs tracking-[0.3em] text-gold uppercase">
                Hours
              </p>
              <p className="mt-3 text-sm text-cream">{site.hours}</p>
              <p className="mt-1 text-xs text-muted">{site.hoursNote}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="rounded-2xl border border-line bg-ink-card p-7 sm:p-9">
            <InquiryForm />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
