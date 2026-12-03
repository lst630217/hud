import Image from "next/image";
import { Suspense } from "react";
import QnaPreview from "@/components/QnaPreview";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";
import type { Dictionary } from "@/lib/i18n";
import { smsHref } from "@/lib/sms";
import { site } from "@/lib/site";

export default function Contact({ d }: { d: Dictionary }) {
  const t = d.contact;

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <div className="mt-14 grid min-w-0 gap-8 [&>*]:min-w-0 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <div data-cta="contact" className="flex h-full flex-col gap-4">
            {/* 768px 에서 3:2 면 사진 높이가 459px 라 첫 화면이 사진으로
                꽉 찹니다. 전화 카드가 폴드 아래로 밀려나므로 가로로 더
                넓게 잘라 295px 로 줄입니다. 1024px 부터는 좌우로 나뉘어
                높이에 여유가 있으니 되돌립니다. */}
            <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-line lg:aspect-3/2">
              <Image
                src={images.serving.src}
                alt={`${d.brand.seoName} — ${t.title}`}
                width={images.serving.width}
                height={images.serving.height}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover"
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
              <p className="mt-2 text-xs text-muted">{t.callNote}</p>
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
                {t.kakaoTitle}
              </p>
              <p className="mt-2 text-xs text-muted">{t.kakaoNote}</p>
            </a>

            {/**
             * 문자 문의.
             *
             * 사이트가 문자를 보내는 것이 아니라 손님 기기의 문자 앱이
             * 받는 번호와 양식이 채워진 채로 열립니다. 보내기는 손님이
             * 누릅니다. 데스크탑에는 문자 앱이 없어 눌러도 아무 일이
             * 일어나지 않으므로 좁은 화면에서만 보여줍니다.
             */}
            <a
              href={smsHref(t.smsBody)}
              className="rounded-2xl border border-line bg-ink-card p-7 transition-colors hover:border-gold/50 lg:hidden"
            >
              <p className="text-xs tracking-[0.3em] text-gold uppercase">
                SMS
              </p>
              <p className="mt-3 font-serif text-xl font-semibold text-cream">
                {t.smsTitle}
              </p>
              <p className="mt-2 text-xs text-muted">{t.smsNote}</p>
            </a>

            <div className="rounded-2xl border border-line bg-ink-card p-7">
              <p className="text-xs tracking-[0.3em] text-gold uppercase">
                {t.hoursLabel}
              </p>
              <p className="mt-3 text-sm text-cream">{site.hours}</p>
              <p className="mt-1 text-xs text-muted">{d.location.hoursNote}</p>
            </div>
          </div>
        </Reveal>

        {/**
         * 비공개 예약 폼 대신 실제 게시판을 보여줍니다.
         *
         * 공개 글이라 전화번호를 받지 않습니다. 받으면 그대로 검색에
         * 색인됩니다. 예약처럼 연락처가 필요한 내용은 전화·카카오톡·
         * 문자로 가도록 위쪽에 버튼을 두었습니다.
         *
         * 세 언어 모두 같은 자리에 게시판이 들어갑니다. 라벨은 사전에서
         * 각 언어 것을 받아 씁니다.
         *
         * 글 내용(질문·답변)은 한국어뿐입니다. 그래서 한때 일본어·중국어
         * 에는 비공개 예약 폼을 대신 넣었는데, 두 언어만 옛 화면에 남고
         * 연락처를 받아 조용히 쌓이는 자리가 되었습니다. 읽을 수 있는
         * 글이 적은 것보다 언어마다 다른 물건이 놓이는 쪽이 나빴습니다.
         */}
        <Reveal delay={140}>
          <Suspense
            fallback={
              <div className="rounded-3xl border border-line bg-ink-card p-7 sm:p-9">
                <p className="text-sm text-muted">{d.qna.loading}</p>
              </div>
            }
          >
            <QnaPreview d={d} />
          </Suspense>
        </Reveal>
      </div>
    </Section>
  );
}
