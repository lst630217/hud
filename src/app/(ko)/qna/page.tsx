import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import QnaShell from "@/components/QnaShell";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { getDictionary } from "@/lib/i18n";
import { listQna, qnaDate, qnaPath, QNA_COPY as c } from "@/lib/qna";
import { site } from "@/lib/site";

const d = getDictionary("ko");
const url = `${site.url}/qna`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  /**
   * 상호를 붙이지 않습니다. 레이아웃이 title.template 으로
   * "%s | 해운대 고구려 룸싸롱" 을 이미 덧붙이기 때문에, 여기서 또
   * 넣으면 상호가 두 번 나옵니다. (og:title 은 템플릿이 적용되지
   * 않으므로 그쪽에만 직접 붙입니다.)
   */
  title: c.title,
  description: c.description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName: d.brand.seoName,
    locale: "ko_KR",
    title: `${c.title} | ${d.brand.seoName}`,
    description: c.description,
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

/**
 * 목록 본문.
 *
 * cacheComponents 가 켜져 있어 DB 조회는 Suspense 안에서만 할 수
 * 있습니다. 바깥 틀은 미리 만들어 두고 목록만 나중에 채웁니다.
 */
async function QnaList() {
  const items = await listQna();

  if (!items.length) {
    return <p className="mt-14 text-base leading-8 text-muted">{c.empty}</p>;
  }

  return (
    <ul className="mt-14 divide-y divide-line/70 border-t border-line/70">
      {items.map((item) => (
        <li key={item.id}>
          <Link
            href={qnaPath(item)}
            className="group flex flex-col gap-3 py-7 transition-colors sm:flex-row sm:items-baseline sm:gap-8"
          >
            <span className="shrink-0 font-serif text-sm text-gold/70 tabular-nums">
              {qnaDate(item.createdAt)}
            </span>
            {/* 하루마다 한 건씩 바뀝니다. 글 수를 주기로 순환합니다. */}
            {item.isToday ? (
              <span className="shrink-0 rounded-full bg-gold/15 px-3 py-1 text-xs whitespace-nowrap text-gold">
                {c.today}
              </span>
            ) : null}
            <span className="min-w-0 flex-1">
              <span className="block font-serif text-xl leading-snug font-semibold text-cream transition-colors group-hover:text-gold sm:text-2xl">
                {item.question}
              </span>
              {/* 가게가 정리한 질문은 작성자가 비어 있습니다. 비어 있으면
                  줄을 만들지 않습니다 — "익명" 을 넣으면 실제 손님이 쓴
                  글처럼 보입니다. */}
              {item.askedBy ? (
                <span className="mt-2 block text-sm text-muted">
                  {item.askedBy}
                </span>
              ) : null}
            </span>
            <span
              className={`shrink-0 rounded-full border px-3 py-1 text-xs whitespace-nowrap ${
                item.answer
                  ? "border-gold/40 text-gold"
                  : "border-line text-muted"
              }`}
            >
              {item.answer ? c.answered : c.pending}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function QnaListPage() {
  return (
    <QnaShell>
      <Section id="qna">
        <SectionHeading
          eyebrow={c.eyebrow}
          title={c.title}
          description={c.description}
          align="left"
        />

        <Suspense
          fallback={
            <p className="mt-14 text-base leading-8 text-muted">불러오는 중…</p>
          }
        >
          <QnaList />
        </Suspense>

        <div className="mt-14 flex flex-col gap-2.5 border-t border-line/70 pt-8 sm:flex-row">
          <a
            href={site.phoneHref}
            className="rounded-full bg-gold px-6 py-3.5 text-center text-sm font-bold text-ink transition-colors hover:bg-gold-soft"
          >
            {site.phone}
          </a>
          <a
            href={site.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#fee500] px-6 py-3.5 text-center text-sm font-bold text-[#191600] transition-opacity hover:opacity-90"
          >
            {d.header.kakao}
          </a>
          <Link
            href="/#contact"
            className="rounded-full border border-line px-6 py-3.5 text-center text-sm font-bold text-cream/85 transition-colors hover:border-gold hover:text-gold"
          >
            {d.contact.title}
          </Link>
        </div>
      </Section>
    </QnaShell>
  );
}
