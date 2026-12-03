import { NextResponse, type NextRequest } from "next/server";
import { NO_SUCH_ROUTE, parseQnaId } from "@/lib/qna-id";

/**
 * 없는 글에 진짜 404 를 돌려줍니다.
 *
 * 페이지 쪽에서는 낼 수 없습니다. `(ko)/layout.tsx` 가 metadata 를
 * 정적 export 로 들고 있어서 Next 가 페이지를 기다리지 않고 PPR
 * 껍데기를 먼저 내보냅니다. 그 시점에 **200 이 굳습니다.** 그 뒤
 * 페이지에서 notFound() 를 던져도 화면만 바뀌고 코드는 그대로입니다.
 *
 * 미들웨어는 첫 바이트보다 먼저 돌아서 라우팅을 바꿀 수 있습니다.
 * 맞는 라우트가 없는 경로로 rewrite 하면 global-not-found 가 404 와
 * 함께 완전한 한국어 화면으로 나갑니다(제목·전화번호·돌아갈 링크).
 *
 * **503 은 넣지 않습니다.** NextResponse.rewrite 에 상태 코드 인자가
 * 없고, 상태는 넘겨진 라우트가 정합니다. 404 가 되는 것은 "맞는
 * 라우트가 없음" 이라는 라우팅 사건이 있기 때문이고, 503 에는 대응하는
 * 사건이 없습니다. 미들웨어에서 Response 를 직접 만들면 가능하지만
 * HTML 을 손으로 들고 있어야 해서 404 문구가 두 곳으로 갈라집니다.
 * 그 대가가 얻는 것보다 큽니다.
 */

/** Supabase 설정값. 이름이 여러 가지인 이유는 lib/supabase.ts 참고. */
function supabaseConfig() {
  const pick = (...names: string[]) => {
    for (const n of names) {
      const v = process.env[n]?.trim();
      if (v) return v;
    }
    return undefined;
  };
  return {
    url: pick("SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_URL"),
    key: pick(
      "SUPABASE_PUBLISHABLE_KEY",
      "SUPABASE_ANON_KEY",
      "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
      "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    ),
  };
}

/**
 * 글이 있는지 봅니다. **세 갈래입니다.**
 *
 * supabase-js 를 쓰지 않고 REST 를 직접 부릅니다. 미들웨어는 요청마다
 * 돌아가므로 번들이 작을수록 좋고, 여기서 필요한 것은 "그 번호의 행이
 * 있는가" 하나입니다. qna_live 뷰를 보기 때문에 공개일이 지나지 않은
 * 글은 없는 것으로 나옵니다 — 게시판 화면과 같은 기준입니다.
 */
async function lookup(
  id: number,
): Promise<"있음" | "없음" | "확인못함"> {
  const { url, key } = supabaseConfig();
  if (!url || !key) return "확인못함";

  try {
    const res = await fetch(
      `${url}/rest/v1/qna_live?id=eq.${id}&select=id&limit=1`,
      {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        // listQna 와 같은 2초입니다. 미들웨어가 매달려 있으면 글
        // 페이지 전체가 그만큼 늦어집니다.
        signal: AbortSignal.timeout(2000),
        cache: "no-store",
      },
    );
    if (!res.ok) return "확인못함";
    const rows = (await res.json()) as unknown[];
    return Array.isArray(rows) && rows.length > 0 ? "있음" : "없음";
  } catch {
    return "확인못함";
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 게시판 목록(/qna)은 늘 있는 경로입니다. 건드리지 않습니다.
  const m = /^\/qna\/([^/]+)\/?$/.exec(pathname);
  if (!m) return NextResponse.next();

  const to404 = () => {
    const url = req.nextUrl.clone();
    url.pathname = NO_SUCH_ROUTE;
    return NextResponse.rewrite(url);
  };

  const id = parseQnaId(m[1]);
  // 번호로 읽을 수 없는 주소는 어떤 상태에서도 열리지 않습니다.
  // DB 를 거치지 않고 404 입니다.
  if (!Number.isSafeInteger(id)) return to404();

  const found = await lookup(id);

  /**
   * **확인못함이면 통과시킵니다.** 404 로 보내면 안 됩니다.
   *
   * Supabase 가 잠깐 흔들린 날 정상 글 열여섯 개가 전부 404 가 되고
   * 검색엔진이 색인된 주소를 지웁니다. 통과시키면 페이지가 자기
   * "불러오지 못했습니다" 화면을 200 으로 그리고, 거기에는 전화
   * 버튼과 목록으로 돌아갈 길이 있습니다. getQna 가 "없는 글" 과
   * "조회 실패" 를 가르도록 고친 것이 이 분기를 위한 선행 작업이었습니다.
   */
  if (found === "없음") return to404();
  return NextResponse.next();
}

export const config = {
  matcher: ["/qna/:path+"],
};
