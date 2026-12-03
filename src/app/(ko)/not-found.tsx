import NotFoundBody from "@/components/NotFoundBody";
import QnaShell from "@/components/QnaShell";
import Section from "@/components/Section";

/**
 * 없는 주소에서 보여줄 화면 — 게시판 경로.
 *
 * 없으면 Next 의 기본 화면("This page could not be found.")이 나갑니다.
 * 영어 한 줄에 헤더도 푸터도 전화번호도 없어서, 거기 떨어진 손님은
 * 돌아갈 길도 연락할 길도 없습니다.
 *
 * 여기로 떨어지는 길이 생각보다 많습니다. 게시판 주소가 질문 문구로
 * 슬러그를 만들기 때문에(qnaPath), 질문을 고치면 옛 링크가 전부 이리
 * 옵니다. 검색 결과에 남은 주소도 마찬가지입니다.
 *
 * 알맹이는 NotFoundBody 한 곳에 있습니다. 404 를 내보내는 자리가 셋이라
 * 각자 문구를 들고 있으면 전화번호가 바뀔 때 빠뜨립니다.
 */
export const metadata = {
  title: "페이지를 찾을 수 없습니다",
  /* robots 는 적지 않습니다. Next 가 notFound 경계에 noindex 를 이미
     넣어서, 같이 선언하면 <meta name="robots"> 가 두 개 나갑니다
     (실측: /qna/205x 에서 noindex 와 noindex, nofollow 둘). 크롤러가
     둘 중 무엇을 따를지는 규정에 없습니다. */
};

export default function NotFound() {
  return (
    <QnaShell>
      <Section id="not-found">
        <NotFoundBody bare />
      </Section>
    </QnaShell>
  );
}
