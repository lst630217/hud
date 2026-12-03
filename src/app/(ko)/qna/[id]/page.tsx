import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import QnaShell from "@/components/QnaShell";
import Section from "@/components/Section";
import { getDictionary } from "@/lib/i18n";
import { parseQnaId } from "@/lib/qna-id";
import {
  getQna,
  qnaDate,
  qnaPath,
  QNA_COPY as c,
  type QnaItem,
} from "@/lib/qna";
import { ogImage } from "@/lib/i18n/metadata";
import { site } from "@/lib/site";

const d = getDictionary("ko");

/**
 * 번호를 뽑는 규칙은 `@/lib/qna-id` 한 곳에 있습니다.
 *
 * 미들웨어가 같은 판단을 해야 하기 때문입니다. 양쪽에 따로 적으면
 * 한쪽만 고쳐져 어긋나고, 그러면 미들웨어가 404 를 낸 글을 페이지는
 * 열 수 있다고 보거나 그 반대가 됩니다.
 */

/** 설명문은 답변을 우선 쓰고, 아직 없으면 질문으로 채웁니다. */
function snippet(item: QnaItem) {
  const text = `${item.question} ${item.answer ?? ""}`
    .replace(/\s+/g, " ")
    .trim();
  return text.length > 155 ? `${text.slice(0, 154)}…` : text;
}

export async function generateMetadata({
  params,
}: PageProps<"/qna/[id]">): Promise<Metadata> {
  const { id } = await params;
  const found = await getQna(parseQnaId(id));
  const item = found.status === "ok" ? found.item : null;

  /**
   * 없는 글은 색인하지 않습니다.
   *
   * 없는 주소는 보통 미들웨어가 먼저 404 로 보냅니다. 여기까지 오는
   * 경우는 **미들웨어가 조회에 실패해 통과시킨 요청**입니다. 그때는
   * 글이 없는지 아닌지 알 수 없으므로 404 로 보내지 않고, noindex 를
   * 달아 검색엔진이 이 화면을 색인에 올리지 않게 합니다.
   */
  if (!item) {
    /**
     * 물려받는 것을 모두 끊습니다.
     *
     * 선언하지 않은 칸은 레이아웃의 buildMetadata("ko") 가 그대로
     * 채웁니다. 그 canonical 은 localePath("ko") = "/" 이라, **없는 글
     * 주소가 noindex 를 단 채 홈을 가리켰습니다.** 구글은 noindex 와
     * rel=canonical 을 같이 쓰지 말라고 합니다 — 충돌하면 noindex 가
     * canonical 대상(= 홈)으로 옮겨 갈 수 있습니다. 순위를 받아야 하는
     * 단 하나의 주소가 거기입니다.
     *
     * null 은 "비운다", undefined 는 "안 건드린다" 입니다. languages 만
     * null 을 받지 않아 빈 객체로 비웁니다.
     */
    return {
      title: c.title,
      description: null,
      /**
       * robots 는 **조회 실패일 때만** 적습니다.
       *
       * "없는 글" 쪽은 본문에서 notFound() 를 부르고, Next 가 그
       * 경계에 noindex 를 이미 넣습니다. 여기서 또 적으면 태그가 두 개
       * 나갑니다 — 글을 지운 직후 미들웨어 캐시가 아직 그 번호를 들고
       * 있는 1분 동안 실측으로 noindex 와 noindex, nofollow 둘이
       * 붙었습니다. 둘 중 무엇을 따를지는 규정에 없습니다.
       *
       * 조회 실패 쪽은 다릅니다. 그 화면은 notFound() 경계가 아니라
       * 200 으로 나가는 정상 렌더라 Next 가 아무것도 넣지 않습니다.
       * 여기서 적지 않으면 "불러오지 못했습니다" 가 색인됩니다.
       *
       * **Next 의 주입은 상태 코드가 아니라 경계가 부릅니다.** 이걸
       * 의심할 이유가 있었습니다 — 글을 지운 직후 60초 동안은
       * 미들웨어가 통과시켜 상태가 200 인데, 그때 Next 가 noindex 를
       * 넣지 않는다면 지운 글 주소가 "없는 글" 화면 그대로 색인될
       * 수 있습니다. 막으려던 것과 정확히 반대가 됩니다.
       *
       * 그 창을 만들어 재 봤고 붙어 있었습니다. 200 인데도 붙습니다.
       *
       *   경우          상태  robots
       *   60초 창       200   noindex
       *   미들웨어 404  404   noindex
       *   조회 실패     200   noindex, nofollow   <- 이 줄만 여기서 옵니다
       *   정상 글       200   index, follow
       *
       * 같은 증상을 세 자리에서 찾았습니다 — not-found.tsx,
       * global-not-found.tsx, 그리고 여기입니다. 네 번째를 만들지
       * 않으려면 위 네 줄 표를 보세요.
       */
      robots:
        found.status === "error" ? { index: false, follow: false } : undefined,
      alternates: { canonical: null, languages: {} },
      openGraph: null,
      twitter: null,
    };
  }

  const url = `${site.url}${qnaPath(item)}`;
  /** 상호는 레이아웃의 title.template 이 붙입니다. 여기서 넣으면 두 번 나옵니다. */
  const title = `${item.question} - ${c.title}`;

  return {
    metadataBase: new URL(site.url),
    title,
    description: snippet(item),
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: d.brand.seoName,
      locale: "ko_KR",
      title: `${title} | ${d.brand.seoName}`,
      description: snippet(item),
      images: [ogImage("ko")],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${d.brand.seoName}`,
      description: snippet(item),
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
}

/**
 * 구조화 데이터.
 *
 * FAQPage 는 질문 하나와 그 답변을 그대로 옮긴 것입니다. 구글은 2023년
 * 8월부터 FAQ 리치 결과를 정부·보건 기관 위주로만 노출하므로 별표 같은
 * 표시를 기대할 자리는 아니고, 페이지가 무엇인지 정확히 알려 주는 용도로
 * 둡니다. BreadcrumbList 는 검색 결과의 경로 표시에 실제로 쓰입니다.
 */
function jsonLd(item: QnaItem) {
  const url = `${site.url}${qnaPath(item)}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: d.brand.seoName,
          item: site.url,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: c.title,
          item: `${site.url}/qna`,
        },
        { "@type": "ListItem", position: 3, name: item.question, item: url },
      ],
    },
  ];

  if (item.answer) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: item.question,
          text: item.question,
          dateCreated: qnaDate(item.createdAt),
          answerCount: 1,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
            url,
            dateCreated: qnaDate(item.answeredAt ?? item.createdAt),
            author: { "@type": "Organization", name: d.brand.seoName },
          },
        },
      ],
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * 글을 찾고 없으면 notFound() 를 부릅니다.
 *
 * 여기서 나오는 것은 **진짜 404 가 아니라 200 + noindex** 입니다.
 * 왜 그런지는 이 파일 맨 아래 QnaDetailPage 의 주석에 적어 두었습니다.
 */
async function QnaArticle({
  params,
}: {
  params: PageProps<"/qna/[id]">["params"];
}) {
  const { id } = await params;
  const found = await getQna(parseQnaId(id));

  /**
   * "없는 글" 과 "조회 실패" 를 가려서 다룹니다.
   *
   * 없는 글은 notFound() 로 보냅니다. 조회 실패는 **보내면 안 됩니다** —
   * Supabase 가 흔들린 날 정상 글 열여섯 개가 전부 404 가 되고,
   * 검색엔진이 색인된 주소를 지웁니다. 그쪽은 "잠시 뒤 다시" 를
   * 보여주고 연락할 길을 둡니다.
   */
  if (found.status === "missing") notFound();
  if (found.status === "error") {
    return (
      <Section id="qna-detail">
        <h1 className="font-serif text-[clamp(1.5rem,4.5vw,2.5rem)] leading-tight font-semibold text-cream">
          {c.loadError}
        </h1>
        <div className="mt-10 flex flex-col gap-2.5 sm:flex-row">
          <a
            data-cta="qna-error"
            href={site.phoneHref}
            className="rounded-full bg-gold px-4 py-3.5 text-center text-sm font-bold text-ink transition-colors hover:bg-gold-soft sm:px-6"
          >
            {site.phone}
          </a>
          <Link
            href="/qna"
            className="rounded-full border border-line px-6 py-3.5 text-center text-sm font-bold text-cream/85 transition-colors hover:border-gold hover:text-gold"
          >
            {c.back}
          </Link>
        </div>
      </Section>
    );
  }
  const item = found.item;

  return (
    <Section id="qna-detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(item)) }}
      />

      <Link
        href="/qna"
        className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-gold"
      >
        ← {c.back}
      </Link>

      <article className="mt-8">
        <p className="text-xs tracking-[0.35em] text-gold uppercase">
          {c.eyebrow}
        </p>
        <h1 className="mt-4 font-serif text-[clamp(1.5rem,4.5vw,2.5rem)] leading-tight font-semibold text-cream">
          {item.question}
        </h1>
        <p className="mt-5 text-sm text-muted">
          {item.askedBy ? `${item.askedBy} · ` : ""}
          {qnaDate(item.createdAt)} · {item.answer ? c.answered : c.pending}
        </p>

        <div className="mt-12 border-t border-line/70 pt-8">
          <p className="text-xs tracking-[0.3em] text-gold uppercase">
            {c.questionLabel}
          </p>
          <p className="mt-4 text-base leading-8 whitespace-pre-line text-cream/85">
            {item.question}
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-gold/30 bg-gold/[0.05] p-7 sm:p-9">
          <p className="text-xs tracking-[0.3em] text-gold uppercase">
            {c.answerLabel}
            {item.answeredAt ? ` · ${qnaDate(item.answeredAt)}` : ""}
          </p>
          <p className="mt-4 text-base leading-8 whitespace-pre-line text-cream/90">
            {item.answer ?? c.waiting}
          </p>
        </div>
      </article>

      <div
        data-cta="qna-detail"
        className="mt-14 flex flex-col gap-2.5 border-t border-line/70 pt-8 sm:flex-row"
      >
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
          href="/qna"
          className="rounded-full border border-line px-6 py-3.5 text-center text-sm font-bold text-cream/85 transition-colors hover:border-gold hover:text-gold"
        >
          {c.back}
        </Link>
      </div>
    </Section>
  );
}

/**
 * 없는 글 주소는 **미들웨어가 404 로 보냅니다.**
 *
 * 이 파일 안에서는 낼 수 없습니다. 그 전제를 세 번 틀렸으니 무엇이
 * 사실인지 적어 둡니다.
 *
 * 렌더 단계로는 안 됩니다. 아래 세 가지를 해 봤습니다.
 *  1. Suspense 를 걷어냄 -> 빌드가 "uncached or runtime data during
 *     prerendering" 으로 실패.
 *  2. `export const instant = false` -> 빌드는 통과하지만 그대로 200.
 *     이 선언은 **내비게이션 검증을 끄는 것**이지 경로를 동적으로
 *     만들지 않습니다(instant.md).
 *  3. 2 + 최상단에서 `await connection()` -> 역시 200.
 *     응답에 `x-nextjs-prerender: 1` 이 그대로 붙습니다.
 *
 * 막히는 이유는 `(ko)/layout.tsx` 가 metadata 를 **정적 export** 로
 * 들고 있어서입니다. Next 가 페이지를 기다릴 필요가 없으니 PPR
 * 껍데기를 먼저 내보내고, 그 순간 200 이 굳습니다.
 *
 * 한때 "그러면 generateMetadata 에서 던지면 된다" 고 적어 두었는데
 * **그것도 틀렸습니다.** `(intl)/[locale]` 에서 404 가 나왔던 것은
 * 거기가 **루트 레이아웃**이라 <html> 첫 바이트보다 먼저 확정돼야
 * 했기 때문입니다. 이 페이지의 generateMetadata 는 껍데기가 나간
 * 뒤에 돌아서 늦습니다.
 *
 * 그보다 더 전에는 "상태 코드와 서버 렌더 중 하나만 고를 수 있다" 고
 * 결론 내려 두었습니다. 그것도 거짓이었습니다. 둘 다 됩니다.
 *
 * 그래서 결정을 **라우팅 단계**로 옮겼습니다(src/middleware.ts).
 * 미들웨어는 첫 바이트보다 먼저 돌므로, 맞는 라우트가 없는 경로로
 * rewrite 하면 global-not-found 가 404 와 함께 완전한 한국어 화면으로
 * 나갑니다. 선행 조건은 getQna 가 "없는 글" 과 "조회 실패" 를 가르는
 * 것이었고 그쪽도 끝났습니다 — 조회가 실패한 날에는 미들웨어가
 * 통과시켜서, 정상 글이 404 가 되는 대신 이 페이지의 "불러오지
 * 못했습니다" 화면이 나갑니다.
 *
 * 아래 generateMetadata 의 noindex 는 그대로 둡니다. 미들웨어가
 * 조회에 실패해 통과시킨 요청이 여기까지 오기 때문입니다. 물려받는
 * 메타데이터까지 끊어 두었으므로 홈 canonical 도 더럽히지 않습니다.
 */
export default function QnaDetailPage({ params }: PageProps<"/qna/[id]">) {
  return (
    <QnaShell>
      <Suspense
        fallback={
          <Section id="qna-detail">
            <p className="text-base leading-8 text-muted">{c.loading}</p>
          </Section>
        }
      >
        <QnaArticle params={params} />
      </Suspense>
    </QnaShell>
  );
}
