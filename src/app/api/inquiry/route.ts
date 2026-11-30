import { NextResponse } from "next/server";

type Inquiry = {
  name?: string;
  phone?: string;
  visitAt?: string;
  people?: string;
  memo?: string;
};

const MAX_LEN = 1000;

function clean(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, MAX_LEN);
}

/**
 * 예약 문의 접수.
 * 기본 동작은 서버 로그 기록까지입니다.
 * INQUIRY_WEBHOOK_URL(슬랙/디스코드 등)을 설정하면 해당 주소로 함께 전달합니다.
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
  };

  if (!inquiry.name || !inquiry.phone) {
    return NextResponse.json(
      { ok: false, error: "성함과 연락처를 입력해 주세요." },
      { status: 400 },
    );
  }

  console.log("[inquiry]", inquiry);

  const webhook = process.env.INQUIRY_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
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
          ].join("\n"),
        }),
      });
    } catch (err) {
      // 웹훅 실패가 손님 쪽 에러로 보이지 않도록 로그만 남깁니다.
      console.error("[inquiry] webhook failed", err);
    }
  }

  return NextResponse.json({ ok: true });
}
