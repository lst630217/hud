-- 공개 문의 게시판 (Q&A)
--
-- 적용 방법 (둘 중 하나)
--   1) Supabase 대시보드 > SQL Editor 에 이 파일 내용을 붙여넣고 실행
--   2) supabase CLI:  supabase link --project-ref <ref> && supabase db push
--
-- `inquiries` 와 왜 별도 테이블인가
--   inquiries 에는 성함과 연락처가 들어 있습니다. 그 테이블에 공개
--   플래그만 달아 두면 실수 한 번으로 손님 전화번호가 검색엔진에
--   올라갑니다. 공개용 글은 처음부터 개인정보가 없는 테이블에 따로
--   적습니다.

create table if not exists public.qna (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  -- 손님이 물어본 내용. 제목 겸 본문으로 씁니다.
  question    text        not null,
  -- 사장님 답변. 아직 못 달았으면 null.
  answer      text,
  answered_at timestamptz,
  -- 화면에 보일 작성자 표기. "익명", "김*님" 처럼 이미 가린 값만 넣습니다.
  -- 실명이나 연락처를 여기에 넣지 마세요.
  asked_by    text        not null default '익명',
  -- 켜야 사이트에 나옵니다. 기본값은 꺼짐 — 사장님이 확인하고 켭니다.
  published   boolean     not null default false
);

comment on table public.qna is
  '공개 문의 게시판. 검색엔진에 색인되므로 개인정보를 절대 넣지 말 것. 손님 연락처는 inquiries 에만 둔다.';
comment on column public.qna.asked_by is
  '화면 표기용. 이미 가린 이름만 넣을 것 (예: 익명, 김*님).';
comment on column public.qna.published is
  'true 여야 사이트와 사이트맵에 나옵니다.';

-- 목록은 공개된 글을 최신순으로 읽습니다.
create index if not exists qna_published_created_at_idx
  on public.qna (created_at desc)
  where published;

alter table public.qna enable row level security;

-- publishable(anon) 키로는 "공개된 글 읽기"만 됩니다.
-- 쓰기·수정은 대시보드(service_role)에서만 합니다.
drop policy if exists "anon can read published qna" on public.qna;
create policy "anon can read published qna"
  on public.qna
  for select
  to anon, authenticated
  using (published);

-- GRANT 가 없으면 정책이 열려 있어도 "permission denied for table" 이
-- 납니다. RLS 는 어떤 행까지인지만 정하고, 테이블에 손댈 수 있는지는
-- GRANT 가 정합니다.
grant select on table public.qna to anon, authenticated;
