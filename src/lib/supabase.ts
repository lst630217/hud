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
const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!url || !key) return null;
  if (!client) {
    client = createClient(url, key, {
      auth: { persistSession: false },
    });
  }
  return client;
}

export const isSupabaseConfigured = Boolean(url && key);

/** `inquiries` 테이블에 들어가는 한 행. */
export type InquiryRow = {
  name: string;
  phone: string;
  visit_at: string | null;
  people: string | null;
  memo: string | null;
  locale: string | null;
};
