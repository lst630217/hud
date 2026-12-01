/**
 * 언어와 무관한 정보 (전화번호, 카카오톡, 도메인, 영업시간 숫자).
 * 문구·번역은 src/lib/i18n/ 에 있습니다.
 */

const rawPhone = "010-9360-9911";

/**
 * 환경변수를 읽되, 비어 있거나 공백뿐이면 "설정 안 됨"으로 보고 기본값을 씁니다.
 * `??` 만 쓰면 빈 문자열("")이 값으로 통과해 링크가 먹통이 되거나 빌드가 깨집니다.
 */
function envOr(value: string | undefined, fallback: string) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

export const site = {
  owner: "차범근",
  /**
   * 사업장 주소. 번역하지 않습니다 — 택시 기사나 지도 앱에 그대로
   * 보여줘야 하므로 어느 언어에서든 한국어 원문을 노출합니다.
   */
  address: "부산광역시 해운대구 마린시티3로 23, 벽산e오렌지프라자 B1",
  addressShort: "해운대구 마린시티3로 23, 벽산e오렌지프라자 B1",
  phone: rawPhone,
  phoneHref: `tel:${rawPhone.replace(/-/g, "")}`,
  kakaoUrl: envOr(
    process.env.NEXT_PUBLIC_KAKAO_URL,
    "https://open.kakao.com/o/sFZQLpZi",
  ),
  hours: "PM 18:00 ~ AM 05:00",
  url: envOr(
    process.env.NEXT_PUBLIC_SITE_URL,
    "https://www.xn--299akkm8y2iaow639b.kr",
  ),
} as const;
