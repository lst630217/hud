import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

/**
 * 공개 문의 게시판 글 등록.
 *
 * 여기서 받는 글은 **그대로 사이트에 공개되고 검색엔진에 색인됩니다.**
 * 그래서 연락처처럼 개인을 특정할 수 있는 값은 받지 않습니다. 예약처럼
 * 개인적인 내용은 전화와 카카오톡으로 받습니다.
 *
 * 이름은 받되 저장하기 전에 가립니다. 원본을 남기지 않습니다.
 */

/** 글 길이 상한. DB 정책에도 같은 값을 걸어 두었습니다. */
const MAX_QUESTION = 500;
const MIN_QUESTION = 2;
const MAX_NAME = 12;

/** 같은 곳에서 연달아 올리는 것을 막습니다. */
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 3;
const recent = new Map<string, number[]>();

function tooMany(key: string) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(key, hits);
  // 서버리스라 메모리가 오래 살지 않습니다. 완벽한 차단이 아니라
  // 손이 미끄러진 연속 등록과 단순 스크립트를 걸러내는 수준입니다.
  if (recent.size > 500) recent.clear();
  return hits.length > MAX_PER_WINDOW;
}

/**
 * 이름 가리기.
 *
 * "홍길동" → "홍*". 한 글자면 그대로 둡니다. 원본은 저장하지 않으므로
 * 나중에 되돌릴 수 없고, 그게 의도입니다.
 */
function maskName(raw: string) {
  const name = raw.trim().replace(/\s+/g, " ").slice(0, MAX_NAME);
  if (!name) return "익*";
  if (name.length === 1) return name;
  return name[0] + "*";
}

export async function POST(request: Request) {
  let body: { question?: unknown; name?: unknown; website?: unknown };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { ok: false, error: "요청 형식이 올바르지 않습니다." },
      { status: 400 },
    );
  }

  // 사람에게는 보이지 않는 칸입니다. 채워져 있으면 자동 등록입니다.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const question =
    typeof body.question === "string"
      ? body.question.trim().slice(0, MAX_QUESTION)
      : "";

  if (question.length < MIN_QUESTION) {
    return NextResponse.json(
      { ok: false, error: "문의 내용을 적어 주세요." },
      { status: 400 },
    );
  }

  /**
   * 연락처가 섞여 들어오면 돌려보냅니다.
   *
   * 공개되는 글이라 전화번호가 그대로 검색에 걸립니다. 손님이 무심코
   * 적는 경우가 많아 막아 두고, 왜 막는지 알려 드립니다.
   */
  if (/\d{2,4}[-.\s]?\d{3,4}[-.\s]?\d{4}/.test(question)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "공개 게시판이라 연락처는 적으실 수 없습니다. 연락이 필요하시면 전화나 카카오톡으로 문의해 주세요.",
      },
      { status: 400 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (tooMany(ip)) {
    return NextResponse.json(
      { ok: false, error: "잠시 뒤에 다시 올려 주세요." },
      { status: 429 },
    );
  }

  const supabase = getSupabase();
  if (!supabase) {
    console.error("[qna] Supabase 가 설정되지 않아 글을 저장하지 못했습니다.");
    return NextResponse.json(
      { ok: false, error: "지금은 등록할 수 없습니다. 전화로 문의해 주세요." },
      { status: 503 },
    );
  }

  const { error } = await supabase.from("qna").insert({
    question,
    asked_by: maskName(typeof body.name === "string" ? body.name : ""),
    published: true,
    is_faq: false,
  });

  if (error) {
    console.error("[qna] 등록 실패", error);
    return NextResponse.json(
      { ok: false, error: "올리지 못했습니다. 잠시 뒤 다시 시도해 주세요." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
