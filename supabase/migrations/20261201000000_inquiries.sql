-- 예약 문의 테이블
--
-- 적용 방법 (둘 중 하나)
--   1) Supabase 대시보드 > SQL Editor 에 이 파일 내용을 붙여넣고 실행
--   2) supabase CLI:  supabase link --project-ref <ref> && supabase db push

create table if not exists public.inquiries (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text        not null,
  phone       text        not null,
  visit_at    text,
  people      text,
  memo        text,
  locale      text,
  -- 사장님이 처리 상태를 표시할 때 씁니다. (new / done / spam 등)
  status      text        not null default 'new'
);

comment on table public.inquiries is '홈페이지 예약 문의. 개인정보(성함·연락처)를 담고 있으므로 보관 기간을 짧게 유지할 것.';

create index if not exists inquiries_created_at_idx
  on public.inquiries (created_at desc);

-- RLS: 기본적으로 모든 접근을 막습니다.
alter table public.inquiries enable row level security;

-- publishable(anon) 키로는 "넣기"만 가능하고 "읽기"는 불가능합니다.
-- 따라서 키가 브라우저에 노출되어도 남의 문의를 조회할 수 없습니다.
-- 조회는 대시보드(service_role) 또는 별도 관리자 인증을 통해서만 합니다.
drop policy if exists "anon can insert inquiries" on public.inquiries;
create policy "anon can insert inquiries"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (true);

-- GRANT 가 없으면 정책이 열려 있어도 "permission denied for table" 이
-- 납니다. RLS 는 어떤 행까지인지만 정하고, 테이블에 손댈 수 있는지는
-- GRANT 가 정합니다.
grant insert on table public.inquiries to anon, authenticated;
