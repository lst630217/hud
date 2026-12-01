import { site } from "@/lib/site";

/**
 * 손님 폰의 문자 앱을 여는 주소.
 *
 * 사이트가 직접 문자를 보내는 것이 아닙니다. 손님 기기의 기본 문자
 * 앱이 열리고 받는 번호와 내용이 채워진 상태로 뜨며, 보내기는 손님이
 * 누릅니다. 서버도 비용도 필요 없는 대신 발송은 손님 번호로 나갑니다.
 *
 * 구분자가 플랫폼마다 다릅니다. iOS 8+ 는 `&body=`, 안드로이드는
 * `?body=` 를 받는데 `?&body=` 는 양쪽 모두에서 동작합니다.
 * 국가번호를 붙인 국제 형식이 기기·통신사 가리지 않고 가장 안전합니다.
 */
const intlPhone = `+82${site.phone.replace(/-/g, "").replace(/^0/, "")}`;

export function smsHref(body: string) {
  return `sms:${intlPhone}?&body=${encodeURIComponent(body)}`;
}
