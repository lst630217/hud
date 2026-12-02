-- 동작 확인용으로 들어간 글 삭제
--
-- 게시판 글쓰기가 실제로 저장되는지 확인하려고 두 건을 올렸습니다.
-- 터미널 인코딩 때문에 한 건은 글자가 깨져 들어갔습니다.
-- 아래를 실행하면 그 둘만 지워집니다. 손님 글과 문답은 그대로입니다.

delete from public.qna where id in (372, 373);

-- 지우기 전에 확인하고 싶으시면 먼저 이걸 실행해 보세요.
--   select id, question, asked_by, created_at from public.qna where id in (372, 373);
