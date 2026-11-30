/**
 * 사이트 전역 데이터 (단일 소스).
 * 문구·연락처를 바꿀 때는 이 파일만 수정하면 전체 페이지에 반영됩니다.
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
  name: "해운대 고구려",
  shortName: "고구려",
  /** 검색에 노출되는 정식 명칭 — 타이틀·H1·구조화 데이터에 함께 쓰입니다. */
  seoName: "해운대 고구려 룸싸롱",
  owner: "차범근",
  /** 줄바꿈(\n)은 히어로 제목에 그대로 반영됩니다. */
  tagline: "해운대의 밤,\n가장 조용한 자리.",
  subTagline:
    "큰길에서 한 걸음 비껴난 자리에 있습니다. 번잡함 없이 일행과의 대화에만 집중하실 수 있도록 준비했습니다.",
  description:
    "해운대 프라이빗 룸. 완전히 분리된 룸과 사전 금액 안내로 생일 모임·회식·비즈니스 자리를 편안하게 치르실 수 있습니다.",
  phone: rawPhone,
  phoneHref: `tel:${rawPhone.replace(/-/g, "")}`,
  kakaoUrl: envOr(
    process.env.NEXT_PUBLIC_KAKAO_URL,
    "https://open.kakao.com/o/sFZQLpZi",
  ),
  /**
   * 가게의 상세 주소는 노출하지 않습니다.
   * (등록된 사업자 주소와 실제 영업 위치가 달라, 잘못 안내하지 않기 위함)
   * 지역만 알리고 정확한 위치는 예약 시 안내합니다.
   */
  area: "부산 해운대구",
  areaShort: "해운대",
  locationNote: "정확한 위치는 예약하실 때 안내해 드립니다.",
  hours: "PM 18:00 ~ AM 05:00",
  hoursNote: "연중무휴 / 예약 권장",
  url: envOr(
    process.env.NEXT_PUBLIC_SITE_URL,
    "https://www.xn--299akkm8y2iaow639b.kr",
  ),
} as const;

export const nav = [
  { href: "#about", label: "공간소개" },
  { href: "#concept", label: "룸 안내" },
  { href: "#service", label: "서비스" },
  { href: "#contact", label: "문의" },
  { href: "#location", label: "오시는 길" },
] as const;

export const about = [
  {
    title: "소란스럽지 않은 공간",
    body: "옆자리 소리가 넘어오지 않도록 룸을 완전히 분리했습니다. 목소리를 높이지 않아도 대화가 이어집니다.",
  },
  {
    title: "묻지 않아도 아는 응대",
    body: "자리의 흐름을 보고 움직입니다. 필요할 때만 들어가고, 그 외에는 방해하지 않습니다.",
  },
  {
    title: "자리에 맞춘 준비",
    body: "모임 성격을 미리 알려주시면 룸과 세팅을 맞춰 두고 기다립니다. 도착해서 고르실 일이 없습니다.",
  },
] as const;

export const occasions = [
  "생일 모임",
  "회식 · 단체",
  "비즈니스 자리",
  "오랜만의 지인",
] as const;

/** `image` 값은 src/lib/images.ts 의 슬롯 키입니다. */
export const concepts = [
  {
    title: "둘셋이 조용히",
    body: "대화가 중심인 자리. 조명과 음악 볼륨을 낮춰 두고 맞이합니다.",
    image: "roomQuiet",
  },
  {
    title: "여럿이 즐겁게",
    body: "단체 모임에 맞춘 넓은 룸. 동선이 겹치지 않도록 좌석을 미리 배치합니다.",
    image: "roomLively",
  },
  {
    title: "격식 있는 자리",
    body: "접대처럼 흐트러지면 안 되는 자리. 응대 시점까지 미리 맞춰 둡니다.",
    image: "roomBusiness",
  },
] as const;

export const reasons = [
  {
    title: "금액을 먼저 말씀드립니다",
    body: "방문 전 통화로 세팅 금액을 정확히 안내합니다. 자리에 앉은 뒤 금액이 달라지는 일은 없습니다.",
  },
  {
    title: "룸마다 완전히 분리",
    body: "독립된 공간으로 구성되어 외부 시선이나 옆방 소음이 닿지 않습니다.",
  },
  {
    title: "정품만, 눈앞에서 개봉",
    body: "모든 주류는 정품이며 세팅 전 개봉을 직접 확인하실 수 있습니다.",
  },
  {
    title: "예약한 그대로 준비",
    body: "모임 성격과 인원에 맞춰 룸을 미리 잡아 둡니다. 도착해서 자리를 기다리실 일이 없습니다.",
  },
] as const;

export const services = [
  {
    title: "무료 픽업",
    body: "부산 전 지역 무료 픽업. 예약하실 때 출발지만 알려주시면 모시러 갑니다.",
  },
  {
    title: "프라이빗 룸",
    body: "룸마다 독립된 공간이라 외부 시선 없이 편하게 이용하실 수 있습니다.",
  },
  {
    title: "영업시간",
    body: "PM 18:00 ~ AM 05:00, 연중무휴로 운영합니다.",
  },
  {
    title: "이른 방문 혜택",
    body: "18:30 ~ 19:00 사이 방문하시면 별도 혜택을 드립니다.",
  },
] as const;

/**
 * 첫 방문 시 뜨는 이벤트 팝업.
 *
 * 내용을 바꾸려면 여기만 고치면 되고, 내리고 싶으면 enabled 를 false 로 두면 됩니다.
 * 방문자가 "오늘 하루 안보기" 를 누르면 24시간 동안 다시 뜨지 않습니다.
 */
export const promo = {
  enabled: true,
  eyebrow: "Event",
  title: "이른 시간 방문 혜택",
  lead: "저녁 7시 이전에 오시는 손님께 특별 할인을 드립니다.",
  highlight: "오후 7시 이전 방문 시 특별 할인",
  highlightNote: "월요일 ~ 토요일",
  footnote: "자세한 조건은 전화 또는 카카오톡으로 문의해 주세요.",
} as const;

export const notices = [
  {
    tag: "EVENT",
    title: "7시 이전 방문 할인",
    body: "월요일 ~ 토요일, 저녁 7시 이전에 오시는 손님께 할인을 적용합니다.",
  },
  {
    tag: "예약",
    title: "주말은 미리 잡아주세요",
    body: "주말과 연휴에는 룸이 일찍 마감됩니다. 전화 또는 카카오톡으로 미리 예약해 주세요.",
  },
  {
    tag: "픽업",
    title: "부산 전 지역 무료 픽업",
    body: "별도 비용 없이 모시러 갑니다. 예약 시 출발 위치를 함께 알려주세요.",
  },
] as const;

/**
 * 검색 노출 목표 키워드 (meta keywords + JSON-LD 용).
 *
 * 앞의 5개가 1순위이며, 뒤쪽은 띄어쓰기 변형과 "룸살롱 / 룸쌀롱" 표기 변형,
 * 오타로 검색하는 경우까지 받기 위한 목록입니다.
 *
 * 참고: meta keywords 는 구글이 무시하고 네이버도 순위에 거의 반영하지 않습니다.
 * 실제 순위에 영향을 주는 것은 title / H1 / 본문 텍스트 / 이미지 alt /
 * 구조화 데이터이므로, 핵심 변형은 footerKeywords 로 화면에도 노출합니다.
 */
export const keywords = [
  "해운대 고구려 룸싸롱",
  "해운대 룸싸롱",
  "해운대 고구려",
  "고구려 룸싸롱",
  "부산 룸싸롱",
  "해운대룸싸롱",
  "해운대 룸살롱",
  "해운대룸살롱",
  "해운대 룸쌀롱",
  "해운대룸쌀롱",
  "해운대고구려",
  "부산룸싸롱",
  "부산 룸살롱",
  "부산룸살롱",
  "부산 룸쌀롱",
  "부산룸쌀롱",
  "해운대 룸",
  "해운대룸",
  "해운대 프라이빗룸",
  "해운대 접대",
  "해운대 회식",
  "해운대 파티",
  "부산 텐프로",
  "부산 쩜오",
  "해운대 생일파티",
  "부산 접대",
  "해운대 유흥",
  "고구려 룸살롱",
  "고구려룸쌀롱",
  "고구려쌀롱",
  "고구려룸살롱",
  "고루려살롱",
  "고구려룸",
  "해운대 고구려룸",
  "부산 고구려룸",
  "고구려 쌀롱",
  "고구려 살롱",
  "해운대 고구려쌀롱",
  "해운대 고구려살롱",
] as const;

/**
 * 푸터에 실제로 보이는 키워드.
 *
 * 전체 목록을 그대로 깔면 키워드 나열로 보여 스팸 판정 위험이 있어,
 * 검색량이 큰 것 위주로 추려서 노출합니다.
 */
export const footerKeywords = [
  "해운대 고구려 룸싸롱",
  "해운대 룸싸롱",
  "해운대 룸살롱",
  "부산 룸싸롱",
  "부산 룸살롱",
  "고구려 룸싸롱",
  "해운대 프라이빗 룸",
  "해운대 접대",
  "해운대 회식",
  "해운대 생일파티",
  "부산 접대",
] as const;
