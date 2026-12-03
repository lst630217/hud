import Link from "next/link";
import QnaForm from "@/components/QnaForm";
import type { Dictionary } from "@/lib/i18n";
import { listQnaPage, qnaDate, qnaPath } from "@/lib/qna";

/**
 * 홈 문의 섹션에 들어가는 게시판 미리보기.
 *
 * 비공개 예약 폼 대신 실제 게시판을 보여줍니다. 공개 글이라 연락처는
 * 받지 않고, 예약처럼 개인적인 내용은 전화와 카카오톡으로 갑니다.
 *
 * DB 조회가 들어 있어 부르는 쪽에서 Suspense 로 감싸야 합니다.
 * cacheComponents 가 켜져 있어 그래야 첫 화면이 먼저 나갑니다.
 */
export default async function QnaPreview({ d }: { d: Dictionary }) {
  const c = d.qna;
  /**
   * 날짜순(최신 먼저)으로만 받습니다.
   *
   * "오늘의 질문" 을 맨 위로 올리지 않습니다. 여기는 게시판과 달리
   * 뱃지를 그리지 않아서, 올려 두면 날짜가 뒤섞인 것으로만 보입니다.
   */
  const { items, total } = await listQnaPage(1, { pinToday: false });
  /**
   * 네 건만 보여줍니다.
   *
   * 다섯 건이면 이 카드가 왼쪽(사진 + 전화 + 카카오 + 영업시간)보다
   * 한 줄만큼 길어져 두 상자의 아래가 어긋납니다.
   */
  const shown = items.slice(0, 4);

  return (
    <div className="rounded-3xl border border-line bg-ink-card p-7 sm:p-9">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <Link
          href="/qna"
          hrefLang="ko"
          className="inline-flex min-h-11 items-center font-serif text-xl font-semibold text-cream transition-colors hover:text-gold sm:text-2xl"
        >
          {c.title}
        </Link>
        {/* 320px 에서 "총 N개의 문의" 와 "전체보기" 가 한 줄에 안 들어가
            8px 넘쳐 잘렸습니다(scrollWidth 162 vs clientWidth 154).
            줄바꿈을 허용합니다.

            세로 간격은 8px 입니다. 줄이 갈리면 "전체보기" 링크와 위
            제목 링크가 세로로 인접하는데, 4px 로 두었더니 손가락이
            옆을 누르기 쉬웠습니다. */}
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-2 text-sm text-muted">
          <span>
            {c.countPrefix} <span className="font-bold text-cream">{total}</span>
            {c.countSuffix}
          </span>
          {/* 글 수 옆에 바로가기 — 목록을 다 보고 싶은 분이 찾는 자리입니다. */}
          {/* 게시판은 한국어 전용 경로입니다. 어느 언어에서 눌러도
              한국어 페이지로 가므로 hreflang 으로 밝혀 둡니다. */}
          <Link
            href="/qna"
            hrefLang="ko"
            className="-mr-2 inline-flex min-h-11 items-center px-2 whitespace-nowrap text-gold transition-colors hover:text-gold-soft"
          >
            {c.viewAll}
          </Link>
        </p>
      </div>

      {/**
        * 글 목록은 한국어입니다.
        *
        * 일본어·중국어 홈에도 같은 자리에 들어가는데, 화면 문구만
        * 번역되고 글 제목은 한국어 그대로입니다. 그 사실을 `lang` 으로
        * 알려 두지 않으면 구글이 이 페이지의 주 언어를 판정할 때
        * 한국어 덩어리를 일본어 본문으로 셉니다. 일본어 질의에 대한
        * 적합도가 떨어지고, 심하면 일본어 페이지로 인식되지 않습니다.
        *
        * 한국어 홈에서는 `lang="ko"` 가 바깥 <html lang="ko"> 와 같아
        * 아무 효과가 없습니다. 조건을 나누지 않고 늘 붙입니다.
        */}
      {shown.length ? (
        <ul
          lang="ko"
          className="mt-6 divide-y divide-line/70 border-t border-line/70"
        >
          {shown.map((item) => (
            <li key={item.id}>
              {/* truncate 는 한 줄에서 자릅니다. 37자짜리 질문이 320px
                  에서 12자만 보였습니다. 두 줄까지 허용해 무슨 질문인지
                  알아볼 수 있게 합니다. */}
              <Link
                href={qnaPath(item)}
                hrefLang="ko"
                className="group flex flex-col gap-2 py-4 transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="line-clamp-2 min-w-0 flex-1 text-sm text-cream transition-colors group-hover:text-gold sm:text-base">
                  {item.question}
                </span>
                <span className="flex shrink-0 items-center gap-2 text-xs text-muted">
                  {item.askedBy ? <span>{item.askedBy}</span> : null}
                  <span>{qnaDate(item.createdAt)}</span>
                  {item.answer ? (
                    /* 바깥 <ul lang="ko"> 안이지만 이 라벨은 번역돼
                       있습니다. 한국어로 선언되면 일본어 "回答済み" 가
                       한국어로 세어집니다.
                       locale 이 아니라 htmlLang 을 씁니다 — 중국어는
                       hreflang 이 zh-Hans 라 lang 도 맞춰야 합니다. */
                    <span lang={d.htmlLang} className="text-gold">
                      {c.answered}
                    </span>
                  ) : null}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-sm leading-7 text-muted">{c.empty}</p>
      )}

      {/* 버튼으로 게시판에 보내지 않고 여기서 바로 남길 수 있게 합니다.
          한 번 더 눌러야 하는 만큼 남기는 사람이 줄어듭니다. */}
      <div className="mt-7 border-t border-line/70 pt-7">
        <p className="font-serif text-lg font-semibold text-cream">
          {c.writeTitle}
        </p>
        <div className="mt-5">
          <QnaForm copy={c} compact />
        </div>
      </div>
    </div>
  );
}
