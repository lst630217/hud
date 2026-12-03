import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import QnaShell from "@/components/QnaShell";
import Section from "@/components/Section";
import { getDictionary } from "@/lib/i18n";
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

/** "/qna/12" 와 "/qna/12-질문-내용" 둘 다 받습니다. 그 외에는 없는 글. */
function parseId(raw: string) {
  /**
   * 앞의 숫자로만 글을 찾습니다. 뒤 슬러그는 읽는 사람을 위한 것이라
   * 질문 문구가 바뀌어도 예전 주소가 깨지지 않습니다.
   *
   * 실제로 퍼져 있는 주소는 `/qna/205-명절에도-하나요` 꼴입니다.
   * 아래 꼴이 모두 205 로 들어오는 것을 확인했습니다.
   *   205 / 205-명절에도-하나요 / 205- / 205%2D%EB%AA%85...
   * `205x`, `-205`, `0205` 는 NaN 이고 부르는 쪽에서 DB 를 거치지 않고
   * "없는 글" 로 갑니다.
   *
   * **decodeURIComponent 를 감싸는 이유.** `%E0%A4%A` 처럼 끊긴
   * 퍼센트 열은 URIError 를 던집니다. 감싸지 않으면 404 가 아니라
   * 500 입니다. 스캐너와 깨진 링크가 실제로 이런 주소를 때립니다.
   */
  let decoded: string;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return NaN;
  }
  // 앞에 0 을 허용하지 않습니다. `/qna/0205` 와 `/qna/205` 가 같은 글을
  // 두 주소로 열어 주던 것을 막습니다. canonical 이 이미 색인 중복은
  // 막고 있었지만, 열리는 주소 자체를 하나로 두는 편이 깔끔합니다.
  const m = /^(0|[1-9]\d*)(?:-.*)?$/.exec(decoded);
  return m ? Number(m[1]) : NaN;
}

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
  const found = await getQna(parseId(id));
  const item = found.status === "ok" ? found.item : null;

  /**
   * 없는 글은 색인하지 않습니다.
   *
   * cacheComponents 를 켜면 동적 경로가 바깥 틀을 먼저 내보내므로
   * 응답 코드가 200 으로 확정됩니다. 즉 없는 주소에 진짜 404 를
   * 돌려줄 수가 없습니다(dynamic·dynamicParams 설정도 이 옵션과
   * 함께 쓸 수 없습니다). 대신 noindex 를 달아 검색엔진이 빈 페이지를
   * 결과에 올리지 않게 합니다. 사람에게는 "없는 글" 화면이 보입니다.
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
     * 게다가 getQna 는 "없는 글" 과 "조회 실패" 를 둘 다 null 로
     * 돌려줍니다. Supabase 가 끊기면 정상 글 16건이 전부 이 가지로
     * 떨어져 같은 head 를 내보냅니다. 실제로 배포본 게시판이 "총 0개"
     * 로 나온 적이 있습니다(인수인계 문서).
     *
     * null 은 "비운다", undefined 는 "안 건드린다" 입니다. languages 만
     * null 을 받지 않아 빈 객체로 비웁니다.
     */
    return {
      title: c.title,
      description: null,
      robots: { index: false, follow: false },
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
  const found = await getQna(parseId(id));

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
 * 없는 글 주소가 404 가 아니라 **200 + noindex** 입니다.
 *
 * 고쳐 보려다 막혔습니다. 다음 사람이 같은 길을 또 파지 않도록
 * 무엇을 해 봤는지 적어 둡니다.
 *
 *  1. 아래 Suspense 를 걷어냄 → 빌드가 "uncached or runtime data during
 *     prerendering" 으로 실패.
 *  2. `export const instant = false` → 빌드는 통과하지만 그대로 200.
 *     이 선언은 **내비게이션 검증을 끄는 것**이지 경로를 동적으로
 *     만들지 않습니다(instant.md).
 *  3. 2 + 페이지 최상단에서 `await connection()` → 역시 200.
 *     응답에 `x-nextjs-prerender: 1` 이 그대로 붙습니다.
 *
 * 막히는 이유: cacheComponents 는 요청 때 할 일 **주변의 정적인 부분을
 * 항상 미리 만듭니다.** 여기서 미리 만들어지는 껍데기는 이 페이지가
 * 아니라 루트 레이아웃의 <html>/<head>/<body> 라서, 이 파일에서 무엇을
 * 해도 막을 수 없습니다. 한 바이트가 먼저 나가는 순간 200 이 굳습니다.
 * cacheComponents 에는 `dynamic = "force-dynamic"` 에 해당하는 탈출구가
 * 없습니다(migrating-to-cache-components.md 에서 없앴습니다).
 *
 * **불가능한 것은 아닙니다.** 위 세 시도가 전부 렌더 단계를 건드렸고,
 * 바꿔야 하는 곳은 그 앞입니다. generateMetadata 는 첫 바이트보다
 * 먼저 돌아서, 거기서 notFound() 를 던지면 진짜 404 가 나갑니다.
 * 같은 저장소에 동작하는 예가 있습니다 — /en 이 404 로 나오는 것은
 * (intl)/[locale]/layout.tsx 의 generateMetadata 가 그렇게 하기
 * 때문입니다.
 *
 * **선행 조건이던 getQna 구분은 끝났습니다.** 이제 "없는 글"(missing)
 * 과 "조회 실패"(error)가 갈리고 react 의 cache() 로 감싸 두어 질의도
 * 요청당 한 번입니다. 남은 것은 404 를 라우팅 단계로 옮기는 일이고,
 * 미들웨어 rewrite 안이 보고서에 있습니다.
 *
 * 그때까지는 noindex 가 방어입니다. 위 generateMetadata 가 물려받는
 * 메타데이터까지 끊어 두었으므로, 적어도 홈 canonical 은 더럽히지
 * 않습니다.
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
