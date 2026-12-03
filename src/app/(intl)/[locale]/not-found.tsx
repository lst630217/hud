import NotFoundBody from "@/components/NotFoundBody";

/**
 * `/foobar` 처럼 한 글자 경로로 들어온 주소.
 *
 * `[locale]` 이 아무 한 글자 경로나 잡아 버리므로, 어느 경로에도 맞지
 * 않는 주소가 전역 404(global-not-found) 까지 가지 못하고 여기서
 * 걸립니다. 레이아웃이 isLocale 검사에 실패해 notFound() 를 던지면
 * 이 파일이 쓰입니다. 없으면 영어 기본 화면이 나갑니다.
 */
export default function LocaleNotFound() {
  return <NotFoundBody />;
}
