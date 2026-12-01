import { NextResponse } from "next/server";
import { getSupabase, type InquiryRow } from "@/lib/supabase";

type Inquiry = {
  name?: string;
  phone?: string;
  visitAt?: string;
  people?: string;
  memo?: string;
  locale?: string;
};

const MAX_LEN = 1000;

function clean(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, MAX_LEN);
}

/** 빈 문자열은 DB 에 NULL 로 넣습니다. */
const orNull = (value: string) => (value ? value : null);

/**
 * 예약 문의 접수.
 *
 * 보관처가 두 군데이며 둘 다 선택입니다.
 *  - Supabase `inquiries` 테이블 (환경변수가 있을 때)
 *  - INQUIRY_WEBHOOK_URL (슬랙/디스코드 등 즉시 알림)
 *
 * 저장이나 알림이 실패해도 손님에게는 에러를 보여주지 않습니다.
 * 문의가 접수되었다는 응답이 더 중요하고, 실패는 서버 로그로 남깁니다.
 * 다만 둘 다 설정돼 있지 않으면 사장님이 문의를 볼 방법이 없으므로
 * 로그에 경고를 남깁니다.
 */
export async function POST(request: Request) {
  let body: Inquiry;

  try {
    body = (await request.json()) as Inquiry;
  } catch {
    return NextResponse.json(
      { ok: false, error: "요청 형식이 올바르지 않습니다." },
      { status: 400 },
    );
  }

  const inquiry = {
    name: clean(body.name),
    phone: clean(body.phone),
    visitAt: clean(body.visitAt),
    people: clean(body.people),
    memo: clean(body.memo),
    locale: clean(body.locale).slice(0, 8),
  };

  if (!inquiry.name || !inquiry.phone) {
    return NextResponse.json(
      { ok: false, error: "성함과 연락처를 입력해 주세요." },
      { status: 400 },
    );
  }

  const supabase = getSupabase();
  const webhook = process.env.INQUIRY_WEBHOOK_URL;

  if (!supabase && !webhook) {
    console.warn(
      "[inquiry] 저장소와 웹훅이 모두 설정되지 않아 로그로만 남습니다. " +
        "NEXT_PUBLIC_SUPABASE_URL / INQUIRY_WEBHOOK_URL 을 확인하세요.",
    );
    console.log("[inquiry]", inquiry);
  }

  const tasks: Promise<unknown>[] = [];

  if (supabase) {
    const row: InquiryRow = {
      name: inquiry.name,
      phone: inquiry.phone,
      visit_at: orNull(inquiry.visitAt),
      people: orNull(inquiry.people),
      memo: orNull(inquiry.memo),
      locale: orNull(inquiry.locale),
    };
    // PostgrestBuilder 는 PromiseLike 라서 Promise.resolve 로 감쌉니다.
    tasks.push(
      Promise.resolve(supabase.from("inquiries").insert(row)).then(
        ({ error }) => {
          if (error) console.error("[inquiry] supabase insert 실패", error);
        },
      ),
    );
  }

  if (webhook) {
    tasks.push(
      fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: [
            "📩 새 예약 문의",
            `성함: ${inquiry.name}`,
            `연락처: ${inquiry.phone}`,
            `희망일시: ${inquiry.visitAt || "-"}`,
            `인원: ${inquiry.people || "-"}`,
            `요청사항: ${inquiry.memo || "-"}`,
            `언어: ${inquiry.locale || "-"}`,
          ].join("\n"),
        }),
      }).catch((err) => console.error("[inquiry] webhook 실패", err)),
    );
  }

  await Promise.allSettled(tasks);

  return NextResponse.json({ ok: true });
}
