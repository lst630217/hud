-- 문의 게시판: 평생 순환
--
-- 글은 공개일이 지나면 영구히 남습니다. 내리지 않습니다.
-- 내렸다 올렸다 하면 색인된 주소가 사라졌다 나타나기를 반복하는데,
-- 구글은 그걸 사이트가 불안정한 신호로 봅니다.
--
-- 대신 "오늘의 질문" 한 개를 매일 바꿔 맨 위에 올립니다. 400개가 있으면
-- 400일 주기로 평생 돕니다. 날짜를 고치지 않으므로 "오래전 글을 오늘
-- 쓴 것처럼" 보이게 하지도 않습니다.
--
-- 계산은 Postgres 가 합니다. 앱에서 new Date() 로 오늘을 알아내면
-- cacheComponents 가 프리렌더를 거부합니다(시각은 렌더마다 달라지는 값).

-- create or replace 는 칸 순서를 바꿀 수 없어 나중에 칸을 끼워 넣을 때
-- "cannot change name of view column" 이 납니다. 지웠다 다시 만듭니다.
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
  -- 오늘 날짜(일 단위)를 글 수로 나눈 나머지와 순번이 맞으면 오늘의 질문
  (live.seq = (floor(extract(epoch from now()) / 86400)::bigint % greatest(live.total, 1)))
    as is_today
from live;

comment on view public.qna_live is
  '공개된 문의글. is_today 가 켜진 한 건이 매일 바뀌며, 글 수를 주기로 평생 순환한다.';

-- 뷰는 security_invoker 이므로 qna 의 RLS 정책이 그대로 적용됩니다.
grant select on table public.qna_live to anon, authenticated;
