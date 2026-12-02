import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import InquiryForm from "@/components/InquiryForm";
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

      {/* 게시판으로 가는 본문 링크. 크롤러가 목록을 찾는 통로이기도 합니다. */}
      {d.locale === "ko" ? (
        <Link
          href="/qna"
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold transition-colors hover:text-gold-soft"
        >
          자주 묻는 질문과 답변 보기
          <span aria-hidden>→</span>
        </Link>
      ) : null}

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <div className="flex h-full flex-col gap-4">
            <div className="relative aspect-3/2 overflow-hidden rounded-2xl border border-line">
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
         * 한국어에서만 보여줍니다. 게시판 글이 한국어라 일본어·중국어
         * 손님에게는 읽을 수 없는 목록만 나옵니다.
         */}
        {d.locale === "ko" ? (
          <Reveal delay={140}>
            <Suspense
              fallback={
                <div className="rounded-3xl border border-line bg-ink-card p-7 sm:p-9">
                  <p className="text-sm text-muted">불러오는 중…</p>
                </div>
              }
            >
              <QnaPreview />
            </Suspense>
          </Reveal>
        ) : (
          <Reveal delay={140}>
            <div className="rounded-2xl border border-line bg-ink-card p-7 sm:p-9">
              <InquiryForm d={d} />
            </div>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
