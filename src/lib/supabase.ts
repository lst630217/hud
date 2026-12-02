import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase 연결.
 *
 * 환경변수가 없으면 `null` 을 돌려줍니다. 문의 API 는 이 값이 없어도
 * 동작하도록 되어 있어서, Supabase 가 꺼져 있거나 설정 전이어도
 * 사이트가 멈추지 않습니다.
 *
 * 여기서 쓰는 키는 **publishable(anon) 키**입니다. 브라우저에 노출돼도
 * 되는 키이며, 실제 보호는 테이블의 RLS 정책이 합니다.
 * `inquiries` 는 INSERT 만 허용하고 SELECT 는 막아 두었으므로
 * 이 키로는 남의 문의를 읽을 수 없습니다. (supabase/migrations 참고)
 */
/**
 * 설정값은 서버에서만 읽습니다.
 *
 * 이 파일을 부르는 곳은 전부 서버입니다(api 라우트와 서버 컴포넌트).
 * 그래서 NEXT_PUBLIC_ 접두사가 없는 이름도 받습니다. 접두사가 붙은
 * 값은 빌드할 때 코드 안에 박히기 때문에, 배포처에 나중에 등록해도
 * 다시 빌드하지 않으면 '없음' 으로 박힌 채 남습니다. 실제로 배포본
 * 게시판이 "총 0개" 로 나온 적이 있습니다.
 *
 * 이름은 흔히 쓰는 것들을 모두 받아 둡니다. 어느 쪽으로 등록해도
 * 동작하는 편이, 이름 하나 때문에 게시판이 비어 보이는 것보다 낫습니다.
 */
function pick(...names: string[]) {
  for (const n of names) {
    const v = process.env[n]?.trim();
    if (v) return v;
  }
  return undefined;
}

function config() {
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

let client: SupabaseClient | null = null;
let warned = false;

export function getSupabase(): SupabaseClient | null {
  const { url, key } = config();
  if (!url || !key) {
    if (!warned) {
      warned = true;
      console.error(
        "[supabase] 설정값이 없어 데이터를 읽거나 쓰지 못합니다. " +
          "배포처 환경변수에 SUPABASE_URL 과 SUPABASE_PUBLISHABLE_KEY 를 등록한 뒤 다시 배포하세요. " +
          `(url ${url ? "있음" : "없음"} / key ${key ? "있음" : "없음"})`,
      );
    }
    return null;
  }
  if (!client) {
    client = createClient(url, key, {
      auth: { persistSession: false },
    });
  }
  return client;
}

export function isSupabaseConfigured() {
  const { url, key } = config();
  return Boolean(url && key);
}

/** `inquiries` 테이블에 들어가는 한 행. */
export type InquiryRow = {
  name: string;
  phone: string;
  visit_at: string | null;
  people: string | null;
  memo: string | null;
  locale: string | null;
};
