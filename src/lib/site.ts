/**
 * 사이트 전역 데이터 (단일 소스).
 * 문구·연락처·메뉴를 바꿀 때는 이 파일만 수정하면 전체 페이지에 반영됩니다.
 */

const rawPhone = "010-4128-5381";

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
  owner: "장동건",
  tagline: "하루의 끝, 남자들의 쉼표가 되는 곳.",
  subTagline:
    "편안한 분위기 속에서 자연스러운 대화와 기분 좋은 술 한잔이 어우러지는 공간.",
  description:
    "해운대 마린시티 프리미엄 프라이빗 룸. 품격 있는 분위기와 세심한 응대로 생일 파티, 회식, 비즈니스 접대, 특별한 저녁을 함께합니다.",
  phone: rawPhone,
  phoneHref: `tel:${rawPhone.replace(/-/g, "")}`,
  kakaoUrl: envOr(
    process.env.NEXT_PUBLIC_KAKAO_URL,
    "https://open.kakao.com/o/sFZQLpZi",
  ),
  address: "부산광역시 해운대구 마린시티3로 23, 벽산e오렌지프라자 B1",
  addressShort: "해운대구 마린시티3로 23, 벽산e오렌지프라자 B1",
  hours: "PM 18:00 ~ AM 05:00",
  hoursNote: "연중무휴 / 예약 권장",
  url: envOr(
    process.env.NEXT_PUBLIC_SITE_URL,
    "https://www.xn--299akkm8y2iaow639b.kr",
  ),
} as const;

export const nav = [
  { href: "#about", label: "공간소개" },
  { href: "#menu", label: "주류안내" },
  { href: "#service", label: "서비스" },
  { href: "#contact", label: "문의" },
  { href: "#location", label: "오시는 길" },
] as const;

export const about = [
  {
    title: "품격 있는 분위기",
    body: "마린시티의 야경과 어우러지는 차분한 인테리어. 소란스럽지 않게, 오늘 하루를 내려놓을 수 있는 공간을 준비했습니다.",
  },
  {
    title: "세심한 응대",
    body: "처음 오신 분도 어색하지 않도록 자리의 흐름을 살피며 응대합니다. 필요한 만큼만, 조용히 챙겨 드립니다.",
  },
  {
    title: "자리에 맞는 세팅",
    body: "생일 파티, 회식, 비즈니스 접대 등 모임의 성격에 맞춰 룸과 세팅을 미리 준비해 드립니다.",
  },
] as const;

export const occasions = [
  "생일 파티",
  "회식 · 단체 모임",
  "비즈니스 접대",
  "지인과의 특별한 저녁",
] as const;

/** `image` 값은 src/lib/images.ts 의 슬롯 키입니다. */
export const concepts = [
  {
    title: "조용한 자리",
    body: "대화 중심의 편안한 분위기. 음악 볼륨과 조명까지 낮춰 세팅합니다.",
    image: "roomQuiet",
  },
  {
    title: "활기찬 자리",
    body: "분위기를 띄우고 싶은 모임에 맞춰 흥겨운 구성으로 준비합니다.",
    image: "roomLively",
  },
  {
    title: "접대 자리",
    body: "격식이 필요한 자리는 동선과 응대를 미리 조율해 매끄럽게 진행합니다.",
    image: "roomBusiness",
  },
] as const;

export const drinks = [
  { name: "12년산 기본 세팅", note: "스탠다드", price: "첫 세팅 전화문의" },
  { name: "17년산 기본 세팅", note: "스탠다드", price: "첫 세팅 전화문의" },
  { name: "발렌타인 30년산", note: "프리미엄", price: "세팅 전화문의" },
  { name: "조니워커 블루라벨", note: "프리미엄", price: "세팅 전화문의" },
] as const;

export const reasons = [
  {
    title: "투명한 금액 안내",
    body: "방문 전 전화 상담으로 세팅 금액을 명확히 안내드립니다. 추가 비용에 대한 부담을 드리지 않습니다.",
  },
  {
    title: "해운대 상위권 서비스",
    body: "해운대 일대에서 꾸준히 재방문으로 증명된 응대 수준을 유지합니다.",
  },
  {
    title: "진심이 담긴 접객",
    body: "매뉴얼이 아니라 손님의 상태를 보고 움직입니다. 불편한 점은 즉시 조정합니다.",
  },
  {
    title: "주류 품질 보장",
    body: "정품 주류만 사용하며, 세팅 전 개봉을 확인해 드립니다.",
  },
] as const;

export const services = [
  {
    title: "무료 픽업 서비스",
    body: "부산 전 지역 무료 픽업. 출발지만 알려주시면 기사님이 모시러 갑니다.",
  },
  {
    title: "프라이빗 룸",
    body: "룸마다 독립된 공간으로 구성되어 외부 시선 없이 편하게 이용하실 수 있습니다.",
  },
  {
    title: "영업시간",
    body: "PM 18:00 ~ AM 05:00, 연중무휴로 운영합니다.",
  },
  {
    title: "얼리 방문 혜택",
    body: "18:30 ~ 19:00 사이 방문 시 특별 혜택을 드립니다.",
  },
] as const;

export const reviews = [
  {
    author: "Jaechul Lee",
    body: "사장님이 끝까지 친절하게 응대해 주셔서 기분 좋게 놀다 왔습니다. 다음에 또 들르겠습니다.",
  },
  {
    author: "포키",
    body: "서비스 만족도 최고였습니다. 자리 분위기를 계속 살펴주셔서 편했어요.",
  },
  {
    author: "jiwon Sung",
    body: "뷰가 잘 보이는 룸에서 지인과 즐거운 시간 보냈습니다. 인테리어가 특히 마음에 들었네요.",
  },
  {
    author: "GIpILCO",
    body: "사장님의 배려와 직원들의 친절함이 너무 좋았어요. 추천합니다.",
  },
  {
    author: "춘식옥분",
    body: "정말 재밌게 놀다왔어요. 분위기, 응대 모두 굿이었습니다.",
  },
  {
    author: "김상훈",
    body: "해운대 쪽에서 제일 편했던 곳. 픽업부터 마무리까지 매끄럽습니다.",
  },
] as const;

export const notices = [
  {
    tag: "EVENT",
    title: "7시 이전 방문 특별 할인",
    body: "월요일 ~ 토요일, 저녁 7시 이전 방문하시는 손님께 특별 할인을 적용합니다.",
  },
  {
    tag: "예약",
    title: "사전 예약을 권장합니다",
    body: "주말 및 연휴에는 룸이 조기에 마감됩니다. 전화 또는 카카오톡으로 미리 예약해 주세요.",
  },
  {
    tag: "픽업",
    title: "부산 전 지역 무료 픽업",
    body: "별도 비용 없이 픽업해 드립니다. 예약 시 출발 위치를 함께 알려주세요.",
  },
] as const;

export const keywords = [
  "해운대 고구려",
  "해운대 룸살롱",
  "부산 룸살롱",
  "마린시티 룸",
  "해운대 프라이빗 룸",
  "부산 접대 장소",
  "해운대 회식 장소",
] as const;
