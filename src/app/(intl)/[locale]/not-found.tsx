import NotFoundBody from "@/components/NotFoundBody";

/**
 * `/foobar` 처럼 한 글자 경로로 들어온 주소.
 *
 * `[locale]` 이 아무 한 글자 경로나 잡아 버리므로, 어느 경로에도 맞지
 * 않는 주소가 전역 404(global-not-found) 까지 가지 못하고 여기서
 * 걸립니다. generateMetadata 의 isSubLocale 검사에 실패해 notFound() 를
 * 던지면 이 파일이 쓰입니다. 없으면 영어 기본 화면이 나갑니다.
 *
 * **서버 HTML 은 비어 있습니다.** generateMetadata 가 던지면 레이아웃
 * 트리가 서버에서 렌더되지 못해 Next 가 빈 껍데기를 내보내고, 한국어
 * 마크업은 RSC 페이로드로만 갑니다. 브라우저에서는 정상이지만 JS 가
 * 꺼진 손님은 백지를 봅니다.
 *
 * 두 가지를 시험해 봤고 **둘 다 안 됩니다.**
 *   1. 이 파일을 지워 global-not-found 로 떨어뜨리기 -> 똑같이 빈 껍데기.
 *   2. 아래 metadata 선언으로 탭 제목이라도 살리기 -> 제목이 여전히
 *      빈 문자열. generateMetadata 가 던지면 그 아래의 metadata 선언도
 *      같이 쓰이지 못합니다.
 *
 * 막는 것은 not-found 경계가 아니라 generateMetadata 의 throw 입니다.
 * 고치려면 거기서 던지기를 그만두고 page.tsx 에서만 던져야 하는데,
 * 그러면 껍데기가 먼저 나가 **404 가 200(소프트 404)이 됩니다.**
 * 상태 코드와 서버 렌더 중 하나만 고를 수 있는 자리이고, 여기서는
 * 상태 코드를 택했습니다 — 이 주소들은 아무 데서도 링크되지 않고,
 * 손님이 실제로 떨어지는 /qna/<옛 링크> 는 머리말까지 정상입니다.
 *
 * 아래 metadata 는 지금 쓰이지 않지만 남겨 둡니다. Next 가 이 동작을
 * 바꾸면 그때 바로 듣습니다.
 */

/**
 * 이 선언이 없으면 탭 제목이 빈 문자열입니다.
 *
 * 나머지 두 404 파일은 둘 다 갖고 있는데 여기만 빠져 있었습니다.
 * 레이아웃의 generateMetadata 가 notFound() 를 던져 멈추므로, 거기서
 * 만들어지던 title 도 같이 사라집니다.
 */
export const metadata = {
  title: "페이지를 찾을 수 없습니다 | 해운대 고구려 룸싸롱",
  /* robots 는 적지 않습니다. Next 가 notFound 경계에 noindex 를 이미
     넣어서, 같이 선언하면 <meta name="robots"> 가 두 개 나갑니다
     (실측: /qna/205x 에서 noindex 와 noindex, nofollow 둘). 크롤러가
     둘 중 무엇을 따를지는 규정에 없습니다. */
};
export default function LocaleNotFound() {
  return <NotFoundBody />;
}
