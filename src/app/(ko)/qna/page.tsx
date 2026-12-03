import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import QnaForm from "@/components/QnaForm";
import QnaShell from "@/components/QnaShell";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { getDictionary } from "@/lib/i18n";
import {
  listQnaPage,
  qnaDate,
  qnaPath,
  QNA_PAGE_SIZE,
  QNA_COPY as c,
} from "@/lib/qna";
import { ogImage } from "@/lib/i18n/metadata";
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
    images: [ogImage("ko")],
  },
  twitter: {
    card: "summary_large_image",
    title: `${c.title} | ${d.brand.seoName}`,
    description: c.description,
    images: [ogImage("ko")],
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

/** 쪽 번호 — 양 끝과 현재 주변만 보여주고 나머지는 생략합니다. */
function pageNumbers(current: number, last: number) {
  const out: (number | "...")[] = [];
  for (let n = 1; n <= last; n++) {
    if (n === 1 || n === last || Math.abs(n - current) <= 2) out.push(n);
    else if (out.at(-1) !== "...") out.push("...");
  }
  return out;
}

/**
 * 목록 본문.
 *
 * cacheComponents 가 켜져 있어 DB 조회는 Suspense 안에서만 할 수
 * 있습니다. 바깥 틀은 미리 만들어 두고 목록만 나중에 채웁니다.
 */
async function QnaList({
  searchParams,
}: {
  searchParams: PageProps<"/qna">["searchParams"];
}) {
  /**
   * 쪽 번호를 여기서 읽습니다.
   *
   * 바깥 컴포넌트에서 읽으면 "요청마다 달라지는 값" 이라 프리렌더가
   * 멈춥니다(cacheComponents). Suspense 안에서 읽어야 바깥 틀은 미리
   * 만들고 목록만 요청 때 채웁니다.
   */
  const sp = await searchParams;
  const raw = Array.isArray(sp.page) ? sp.page[0] : sp.page;
  const page = Math.max(1, Number(raw) || 1);

  const { items, total } = await listQnaPage(page);

  /**
   * 글이 하나도 없을 때.
   *
   * 전에는 안내 문장 한 줄이었습니다. 그러면 이 화면에 **누를 것이
   * 하나도 없습니다** — 아래 글쓰기 폼과 연락처 버튼은 한참 밑이라
   * 360px 에서 첫 전화 버튼이 y=1230, 폴드 밖입니다. 게시판이 비는
   * 상황은 Supabase 가 흔들린 날이고, 하필 그날 들어온 손님이
   * 돌아갈 길도 연락할 길도 없는 화면을 봅니다.
   *
   * 안내와 연락 수단을 한 카드에 같이 둡니다.
   */
  if (!items.length) {
    return (
      <div className="mt-10 rounded-3xl border border-line bg-ink-card p-6 sm:p-9">
        {/**
          * 버튼이 안내문보다 **위**에 옵니다.
          *
          * 320x568 같은 짧은 화면에서는 섹션 설명 128px 과 이 안내문
          * 128px 이 겹쳐 글만 256px 이 쌓이고, 버튼이 y=561 로 폴드
          * 밖으로 밀렸습니다. 게시판이 빈 화면에서 손님에게 필요한
          * 것은 "왜 비었는지" 보다 "그럼 어디로 연락하는지" 입니다.
          */}
        <div
          data-cta="qna-empty"
          className="flex flex-col gap-2.5 sm:flex-row"
        >
          {/* 320px 에서는 칸이 좁습니다. 본문이 플로팅 버튼을 비켜
              88px 를 내주고 카드 안쪽 여백까지 빼면 156px 만 남는데,
              px-6 이면 전화번호가 두 줄로 꺾여 버튼이 56 에서 84px 로
              자랍니다. 좁은 화면에서만 좌우 여백을 줄입니다.

              whitespace-nowrap 은 쓰지 않습니다. 지금 여유가 14px
              뿐이라(버튼 162, 글자 116 + 여백 32) 대체 폰트처럼 자폭이
              넓은 글꼴이 걸리면 그 여유를 먹습니다. nowrap 이면 그때
              꺾이는 대신 **넘쳐서 잘립니다.** 꺾이는 쪽이 안전하고,
              꺾여도 첫 버튼은 폴드 안에 남습니다. */}
          <a
            href={site.phoneHref}
            className="rounded-full bg-gold px-4 py-3.5 text-center text-sm font-bold text-ink transition-colors hover:bg-gold-soft sm:px-6"
          >
            {site.phone}
          </a>
          <a
            href={site.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#fee500] px-4 py-3.5 text-center text-sm font-bold text-[#191600] transition-opacity hover:opacity-90 sm:px-6"
          >
            {d.hero.ctaKakao}
          </a>
        </div>
        <p className="mt-6 text-base leading-8 text-muted">{c.empty}</p>
      </div>
    );
  }

  const last = Math.max(1, Math.ceil(total / QNA_PAGE_SIZE));

  return (
    <>
      <p className="mt-10 text-sm text-muted">
        총 <span className="font-bold text-cream">{total}</span>
        {c.countSuffix}
      </p>

      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={qnaPath(item)}
              className="group block rounded-2xl border border-line bg-ink-card px-6 py-5 transition-colors hover:border-gold/50 sm:px-7"
            >
              <p className="font-serif text-lg leading-snug font-semibold text-cream transition-colors group-hover:text-gold sm:text-xl">
                {item.question}
              </p>
              <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                {/* 가게가 정리한 질문은 작성자를 비워 둡니다. "익명" 을
                    넣으면 실제 손님이 쓴 글처럼 보입니다. */}
                {item.askedBy ? (
                  <>
                    <span>{item.askedBy}</span>
                    <span aria-hidden>·</span>
                  </>
                ) : null}
                <span>{qnaDate(item.createdAt)}</span>
                {item.answer ? (
                  <>
                    <span aria-hidden>·</span>
                    <span className="text-gold">{c.answered}</span>
                  </>
                ) : null}
                {item.isToday ? (
                  <>
                    <span aria-hidden>·</span>
                    <span className="text-gold/80">{c.today}</span>
                  </>
                ) : null}
                <span aria-hidden>·</span>
                <span className="text-cream/70 group-hover:text-gold">
                  {c.detail}
                </span>
              </p>
            </Link>
          </li>
        ))}
      </ul>

      {last > 1 ? (
        <nav
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
          aria-label={c.title}
        >
          {page > 1 ? (
            <Link
              href={page - 1 === 1 ? "/qna" : `/qna?page=${page - 1}`}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line px-4 text-sm text-cream/85 transition-colors hover:border-gold hover:text-gold"
            >
              {c.prev}
            </Link>
          ) : null}

          {pageNumbers(page, last).map((n, i) =>
            n === "..." ? (
              <span
                key={`gap-${i}`}
                className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-muted"
                aria-hidden
              >
                …
              </span>
            ) : (
              <Link
                key={n}
                href={n === 1 ? "/qna" : `/qna?page=${n}`}
                aria-current={n === page ? "page" : undefined}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-sm transition-colors ${
                  n === page
                    ? "bg-gold font-bold text-ink"
                    : "border border-line text-cream/85 hover:border-gold hover:text-gold"
                }`}
              >
                {n}
              </Link>
            ),
          )}

          {page < last ? (
            <Link
              href={`/qna?page=${page + 1}`}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line px-4 text-sm text-cream/85 transition-colors hover:border-gold hover:text-gold"
            >
              {c.next}
            </Link>
          ) : null}
        </nav>
      ) : null}
    </>
  );
}

export default function QnaListPage({ searchParams }: PageProps<"/qna">) {
  return (
    <QnaShell>
      {/* 홈 섹션들은 위아래로 넉넉히 띄우지만, 게시판은 머리말 바로
          아래가 본문입니다. 기본 여백(py-16 sm:py-24)을 그대로 두면
          헤더 96 + 섹션 112 = 208px 가 비어 첫 글이 한참 아래로
          밀립니다. 위쪽만 줄입니다. */}
      <Section id="qna" className="pt-8 sm:pt-12 lg:pt-14">
        <SectionHeading
          as="h1"
          eyebrow={c.eyebrow}
          title={c.title}
          description={c.description}
          align="left"
        />

        <Suspense
          fallback={
            <p className="mt-10 text-base leading-8 text-muted">불러오는 중…</p>
          }
        >
          <QnaList searchParams={searchParams} />
        </Suspense>

        <div className="mt-14">
          <QnaForm copy={c} />
        </div>

        <div
          data-cta="qna-list"
          className="mt-10 flex flex-col gap-2.5 border-t border-line/70 pt-8 sm:flex-row"
        >
          {/* 320px 에서는 칸이 좁습니다. 본문이 플로팅 버튼을 비켜
              88px 를 내주고 카드 안쪽 여백까지 빼면 156px 만 남는데,
              px-6 이면 전화번호가 두 줄로 꺾여 버튼이 56 에서 84px 로
              자랍니다. 카드가 함께 커져 버튼이 폴드 밖으로 밀렸습니다.
              좁은 화면에서만 좌우 여백을 줄이고 줄바꿈을 막습니다. */}
          <a
            href={site.phoneHref}
            className="rounded-full bg-gold px-4 py-3.5 text-center text-sm font-bold text-ink transition-colors hover:bg-gold-soft sm:px-6"
          >
            {site.phone}
          </a>
          <a
            href={site.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#fee500] px-4 py-3.5 text-center text-sm font-bold text-[#191600] transition-opacity hover:opacity-90 sm:px-6"
          >
            {d.header.kakao}
          </a>
        </div>
      </Section>
    </QnaShell>
  );
}
