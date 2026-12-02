-- 손님이 직접 글을 쓰는 공개 문의 게시판
--
-- 지금까지는 가게가 정리한 문답만 있었습니다. 손님이 직접 올릴 수
-- 있어야 진짜 게시판이 됩니다.

-- 가게가 쓴 글과 손님이 쓴 글을 구분합니다.
alter table public.qna
  add column if not exists is_faq boolean not null default false;

comment on column public.qna.is_faq is
  'true 면 가게가 정리한 자주 묻는 질문. false 면 손님이 직접 올린 글.';

-- 지금까지 넣은 것은 전부 가게가 쓴 글입니다.
update public.qna set is_faq = true where asked_by = '' and is_faq = false;

-- ── 손님 글 등록 ──
--
-- publishable(anon) 키는 브라우저에 노출되므로, 정책에서 넣을 수 있는
-- 값을 좁게 묶습니다. 답변을 스스로 달거나 자주 묻는 질문으로 위장하거나
-- 미래 날짜로 올려 목록 맨 위를 차지하는 것을 막습니다.
drop policy if exists "anon can post question" on public.qna;
create policy "anon can post question"
  on public.qna
  for insert
  to anon, authenticated
  with check (
    published
    and answer is null
    and answered_at is null
    and not is_faq
    and publish_at <= now() + interval '1 minute'
    and char_length(question) between 2 and 500
    and char_length(coalesce(asked_by, '')) <= 12
  );

grant insert on table public.qna to anon, authenticated;

-- 뷰도 새 칸을 같이 내보냅니다.
--
-- create or replace 로는 안 됩니다. 이미 있는 뷰의 칸 순서를 바꿀 수
-- 없어서 "cannot change name of view column" 이 납니다. 지웠다 다시
-- 만듭니다. 뷰에 딸린 데이터가 없으니 안전합니다.
drop view if exists public.qna_live;

create view public.qna_live
with (security_invoker = true) as
with live as (
  select
    q.*,
    row_number() over (order by q.publish_at, q.id) - 1 as seq,
    count(*) over () as total
  from public.qna q
  where q.published and q.publish_at <= now()
)
select
  live.id,
  live.question,
  live.answer,
  live.created_at,
  live.answered_at,
  live.asked_by,
  live.publish_at,
  live.is_faq,
  (live.seq = (floor(extract(epoch from now()) / 86400)::bigint % greatest(live.total, 1)))
    as is_today
from live;

grant select on table public.qna_live to anon, authenticated;
