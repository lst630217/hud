import { cache } from "react";
import { ko } from "@/lib/i18n/ko";
import { getSupabase } from "@/lib/supabase";

/**
 * 공개 문의 게시판.
 *
 * 한국어 전용입니다. 손님이 한국어로 남긴 글과 그 답변이라 번역본을
 * 따로 두는 것이 의미가 없고, 번역 페이지를 만들면 같은 내용이 세 벌로
 * 늘어 중복 문서가 됩니다.
 *
 * Supabase 가 설정되지 않았거나 조회에 실패하면 빈 배열을 돌려줍니다.
 * 게시판이 비어 보일 뿐 사이트는 그대로 동작합니다.
 *
 * "아직 공개일이 안 된 글" 은 여기서 거르지 않습니다. RLS 정책이
 * `publish_at <= now()` 로 Postgres 안에서 막습니다. 여기서 JS 의
 * `new Date()` 로 거르면 프리렌더가 멈추고(시각은 렌더마다 달라지는
 * 값이라 Next 가 거부합니다), 무엇보다 화면에서만 거르면 publishable
 * 키로 직접 조회할 때 공개 전 글이 그대로 나옵니다.
 */
export type QnaItem = {
  id: number;
  question: string;
  answer: string | null;
  createdAt: string;
  answeredAt: string | null;
  askedBy: string;
  /** 오늘의 질문. 하루마다 한 건씩 바뀌며 글 수를 주기로 순환합니다. */
  isToday: boolean;
};

type Row = {
  id: number;
  question: string;
  answer: string | null;
  created_at: string;
  publish_at: string | null;
  answered_at: string | null;
  asked_by: string | null;
  is_today: boolean | null;
};

const toItem = (r: Row): QnaItem => ({
  id: r.id,
  question: r.question,
  answer: r.answer,
  createdAt: r.publish_at ?? r.created_at,
  answeredAt: r.answered_at,
  askedBy: r.asked_by ?? "",
  isToday: Boolean(r.is_today),
});

const COLUMNS =
  "id, question, answer, created_at, answered_at, asked_by, publish_at, is_today";

/**
 * is_faq 는 일부러 읽지 않습니다.
 *
 * 화면에서는 쓰지 않는 칸인데(작성자가 비었는지로 이미 구분합니다),
 * 목록에 넣어 두면 그 칸을 만드는 마이그레이션이 아직 안 돌아간
 * 데이터베이스에서 질의 전체가 실패해 게시판이 통째로 비어 보입니다.
 * 쓰지 않는 값 때문에 화면이 죽는 일은 없어야 합니다.
 */

/**
 * 조회는 qna_live 뷰를 씁니다.
 *
 * 뷰가 "공개일이 지난 글" 만 걸러 주고 오늘의 질문도 표시해 줍니다.
 * security_invoker 라 원본 테이블의 RLS 정책이 그대로 적용됩니다.
 */
const TABLE = "qna_live";

/** 한 쪽에 보여줄 글 수. */
export const QNA_PAGE_SIZE = 10;

/**
 * 공개된 글 한 쪽.
 *
 * 전체 개수를 함께 돌려줍니다. 글이 수백 개가 되면 한 번에 내려받는
 * 것이 느리고, 쪽 번호를 그리려면 총 개수가 필요합니다.
 *
 * `pinToday` 는 "오늘의 질문" 한 건을 맨 위로 올릴지입니다.
 *
 * 게시판(`/qna`)에서는 켭니다. 그 자리에는 "오늘의 질문" 뱃지가 같이
 * 붙어서, 날짜가 뒤에 있는 글이 위에 있는 이유가 화면에 설명됩니다.
 *
 * 홈 미리보기에서는 끕니다. 거기는 뱃지를 그리지 않고 날짜만 찍기
 * 때문에, 올려 둔 글이 날짜순을 깬 것처럼만 보입니다. 실제로 홈에서
 * 11-24 글이 12-03 글 위에 있어 정렬이 깨진 것으로 보였습니다.
 */
export async function listQnaPage(
  page = 1,
  { pinToday = true }: { pinToday?: boolean } = {},
): Promise<{
  items: QnaItem[];
  total: number;
}> {
  const supabase = getSupabase();
  if (!supabase) return { items: [], total: 0 };

  const from = (Math.max(1, page) - 1) * QNA_PAGE_SIZE;
  const base = supabase.from(TABLE).select(COLUMNS, { count: "exact" });
  const { data, error, count } = await (pinToday
    ? base.order("is_today", { ascending: false })
    : base
  )
    .order("publish_at", { ascending: false })
    .range(from, from + QNA_PAGE_SIZE - 1);

  if (error) {
    console.error("[qna] 목록 조회 실패", error);
    return { items: [], total: 0 };
  }
  return { items: (data as Row[]).map(toItem), total: count ?? 0 };
}

/**
 * 사이트맵처럼 전체가 필요할 때.
 *
 * **2초 타임아웃을 겁니다.** 이 함수는 /sitemap.xml 에서 요청마다
 * 불리는데, Supabase 가 죽어 DNS 가 실패하면 기본값으로는 끝까지
 * 기다립니다. 실측 7.0초였습니다. 크롤러가 그만큼 기다리거나 플랫폼
 * 타임아웃에 걸립니다. 2초 안에 못 받으면 빈 배열로 떨어지고,
 * sitemap.ts 가 정적 경로만 200 으로 내보냅니다.
 */
export async function listQna(limit = 1000): Promise<QnaItem[]> {
  const supabase = getSupabase();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from(TABLE)
    .select(COLUMNS)
    .order("publish_at", { ascending: false })
    .limit(limit)
    .abortSignal(AbortSignal.timeout(2000));

  if (error) {
    console.error("[qna] 목록 조회 실패", error);
    return [];
  }
  return (data as Row[]).map(toItem);
}

/**
 * 글 하나를 찾은 결과.
 *
 * **"없는 글" 과 "조회 실패" 를 가릅니다.** 전에는 둘 다 null 이라
 * 부르는 쪽이 구분할 수 없었고, 그래서 세 자리가 막혀 있었습니다.
 *
 *   진짜 404 를 내려면 "없는 글" 일 때만 던져야 합니다. 구분 없이
 *     던지면 Supabase 가 흔들린 날 정상 글이 전부 404 가 됩니다.
 *   소프트 404 해소도 같은 조건이 선행입니다.
 *   사이트맵은 설정 누락과 일시 장애를 이미 가르고 있는데, 글 조회
 *     쪽만 뭉뚱그려져 있었습니다.
 */
export type QnaLookup =
  | { status: "ok"; item: QnaItem }
  /** 그런 글이 없거나 아직 공개일이 안 됐습니다. 404 로 보낼 수 있습니다. */
  | { status: "missing" }
  /** DB 가 대답하지 않았습니다. **404 로 보내면 안 됩니다.** */
  | { status: "error" };

/**
 * 글 하나.
 *
 * react 의 cache 로 감쌉니다. generateMetadata 와 본문에서 각각 부르는데
 * supabase-js 는 fetch 중복 제거를 하지 않아, 감싸지 않으면 요청마다
 * 같은 질의가 두 번 나갑니다.
 *
 * 타임아웃은 listQna 와 같은 이유로 2초입니다.
 */
export const getQna = cache(async (id: number): Promise<QnaLookup> => {
  /**
   * **순서가 중요합니다.** 번호 검사가 설정 검사보다 앞에 와야 합니다.
   *
   * 반대로 두었다가 버그가 났습니다. 설정값이 아예 없는 상태에서는
   * `/qna/205x` 처럼 **어떤 상태에서도 열릴 수 없는 주소**까지 전부
   * "잠시 뒤 다시 오세요" 로 갔습니다.
   *
   * 장애 모드가 둘이라 한쪽만 재면 놓칩니다.
   *   설정값 없음  -> getSupabase() 가 null. 이 순서가 그때 드러납니다.
   *   호스트 불통  -> 클라이언트는 만들어지고 질의에서 실패합니다.
   * 저는 두 번째만 재고 통과로 봤습니다.
   */
  if (!Number.isSafeInteger(id)) return { status: "missing" };

  const supabase = getSupabase();
  if (!supabase) return { status: "error" };

  const { data, error } = await supabase
    .from(TABLE)
    .select(COLUMNS)
    .eq("id", id)
    .abortSignal(AbortSignal.timeout(2000))
    .maybeSingle();

  if (error) {
    console.error("[qna] 조회 실패", error);
    return { status: "error" };
  }
  return data ? { status: "ok", item: toItem(data as Row) } : { status: "missing" };
});

/**
 * 글 주소. `/qna/3-오늘-영업하나요` 처럼 주제가 드러나게 만듭니다.
 *
 * 숫자만 있는 주소는 사람도 검색엔진도 무슨 글인지 알 수 없습니다.
 * 앞의 번호로 글을 찾으므로 질문 문구가 바뀌어도 주소가 깨지지 않고,
 * `/qna/3` 처럼 뒤를 떼고 들어와도 같은 글이 열립니다. 다만 색인되는
 * 주소는 canonical 로 지정한 이 형태 하나뿐입니다.
 */
export function qnaPath(item: Pick<QnaItem, "id" | "question">) {
  const slug = item.question
    .replace(/[^\p{Script=Hangul}\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 30)
    .replace(/-+$/, "");
  return slug ? `/qna/${item.id}-${slug}` : `/qna/${item.id}`;
}

/** 날짜를 2026-11-22 형태로. 스키마 데이터와 화면 표기를 같이 씁니다. */
export function qnaDate(value: string | null) {
  return value ? value.slice(0, 10) : "";
}

/**
 * 한국어 게시판 화면 문구.
 *
 * 실체는 사전(`i18n/ko.ts` 의 `qna`)에 있습니다. 여기서 다시 적지
 * 않습니다 — 두 군데 적으면 한쪽만 고쳐져 어긋납니다.
 *
 * `/qna` 경로는 한국어 전용이라 이 상수를 그대로 씁니다. 홈 미리보기는
 * 일본어·중국어에도 나가므로 사전에서 해당 언어 것을 받아 씁니다.
 */
export const QNA_COPY = ko.qna;
