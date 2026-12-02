-- 테이블 접근 권한(GRANT)
--
-- 앞선 마이그레이션에서 RLS 정책만 만들고 GRANT 를 빠뜨렸습니다.
--
-- 둘은 역할이 다릅니다.
--   GRANT  — 이 역할이 테이블에 손댈 수 있는가
--   RLS    — 손댈 수 있다면, 어떤 행까지인가
--
-- GRANT 가 없으면 정책이 아무리 열려 있어도 "permission denied for
-- table" 이 납니다. 대시보드 UI 로 만든 테이블은 기본 권한이 따라붙지만
-- SQL 로 직접 만들면 붙지 않습니다.

-- 문의 접수: 넣기만 됩니다. 읽기는 주지 않으므로 publishable 키로
-- 남의 문의를 조회할 수 없습니다.
grant insert on table public.inquiries to anon, authenticated;

-- 공개 문의 게시판: 읽기만 됩니다. 어떤 행을 읽을지는 RLS 정책이
-- 정합니다(published 이고 publish_at 이 지난 글).
grant select on table public.qna to anon, authenticated;
