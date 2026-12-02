-- 문의 게시판: 예약 공개
--
-- 글을 미리 넣어 두고 하루에 하나씩 드러나게 합니다.
--
-- 왜 cron 이 아닌가
--   pg_cron 으로 매일 한 줄씩 published 를 켜는 방법도 있지만, 돌아가는
--   작업이 하나 늘고 멈추면 아무도 모릅니다. 각 글에 "이 날부터 보인다"
--   를 적어 두고 조회할 때 거르면 움직이는 부품이 없습니다.

alter table public.qna
  add column if not exists publish_at timestamptz not null default now();

comment on column public.qna.publish_at is
  '이 시각부터 사이트에 보입니다. 미리 넣어 둔 글을 하루에 하나씩 드러낼 때 씁니다.';

-- 기존 글은 작성 시각부터 보이게 맞춥니다.
update public.qna set publish_at = created_at where publish_at > created_at;

-- 목록은 "공개 켜짐 + 공개일 지남" 을 최신순으로 읽습니다.
drop index if exists public.qna_published_created_at_idx;
create index if not exists qna_live_idx
  on public.qna (publish_at desc)
  where published;

-- RLS 도 같은 조건으로 막습니다. 화면에서만 거르면 publishable 키로
-- 직접 조회할 때 아직 공개 전인 글이 보입니다.
drop policy if exists "anon can read published qna" on public.qna;
create policy "anon can read live qna"
  on public.qna
  for select
  to anon, authenticated
  using (published and publish_at <= now());
