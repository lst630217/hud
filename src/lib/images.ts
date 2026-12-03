/**
 * 이미지 슬롯 매니페스트.
 *
 * 각 슬롯은 `public/images/` 아래 확정된 경로를 가집니다.
 * 현재는 같은 비율의 다크 그라데이션 플레이스홀더가 들어 있으며,
 * GPT로 뽑은 이미지를 같은 파일명으로 덮어쓰면 코드 수정 없이 반영됩니다.
 *
 * 생성 프롬프트 전문은 docs/image-prompts.md 참고.
 */

export type ImageSlot = {
  /** public 기준 경로 */
  src: string;
  /** 실제 파일 픽셀 크기 (next/image 레이아웃 계산용) */
  width: number;
  height: number;
  /** 스크린리더용 설명 — 장식용 슬롯은 빈 문자열 */
  alt: string;
};

export const images = {
  hero: {
    src: "/images/hero-lobby.webp",
    width: 3200,
    height: 1800,
    /**
     * 첫 화면 배경. 장식이 아니라 업장을 보여주는 사진이라 설명을
     * 답니다. 한때 여기는 빈 문자열이고 Hero.tsx 가 alt 를 따로
     * 만들어 넣고 있었습니다 — 두 군데가 다른 말을 했습니다.
     */
    alt: "해운대 고구려 룸싸롱 로비",
  },

  /**
   * 첫 화면 인물.
   *
   * 배경이 투명한 누끼입니다(그린스크린 원본 -> scripts/cutout.mjs --green).
   *
   * 3840px 원본에서 땄습니다. 처음에는 1376px 판에서 땄는데 인물이
   * 244px 밖에 안 되어 2.5배로 억지로 키웠고, 선명도가 16 이었습니다.
   * 새 원본에서는 681px 를 그대로 건져 **49** 가 됐습니다(라플라시안
   * 분산, 같은 폭으로 맞춰 비교). 억지로 키운 판을 쓰지 마세요.
   *
   * 반투명 가장자리의 초록기는 build 과정에서 한 번 더 눌렀습니다
   * (.staging/hero2/build-figure.mjs). 어두운 배경 위에 올리면 그 띠가
   * 형광으로 뜹니다.
   */
  heroFigure: {
    src: "/images/hero-figure-hi.webp",
    width: 681,
    height: 2125,
    alt: "",
  },
  aboutSpace: {
    src: "/images/about-space.webp",
    width: 1400,
    height: 1750,
    alt: "해운대 고구려 룸싸롱 라운지에서 손님을 맞이하는 직원",
  },
  welcome: {
    src: "/images/welcome-greeting.webp",
    width: 2000,
    height: 859,
    alt: "룸 입구에서 손님을 맞이하고 안내하는 직원들",
  },
  serving: {
    src: "/images/reception.webp",
    width: 1400,
    height: 933,
    alt: "해운대 고구려 룸싸롱 프런트에서 손님을 맞이하는 접수 직원",
  },
  roomQuiet: {
    src: "/images/room-quiet.webp",
    width: 1200,
    height: 800,
    alt: "해운대 룸싸롱 — 조용한 대화에 맞춘 소규모 프라이빗 룸",
  },
  roomLively: {
    src: "/images/room-lively.webp",
    width: 1200,
    height: 800,
    alt: "해운대 룸싸롱 — 단체 모임용 넓은 프라이빗 룸",
  },
  roomBusiness: {
    src: "/images/room-business.webp",
    width: 1200,
    height: 800,
    alt: "부산 룸싸롱 — 비즈니스 접대용 프라이빗 룸",
  },
  drinks: {
    src: "/images/drinks.webp",
    width: 1600,
    height: 1067,
    alt: "대리석 테이블에 세팅된 위스키와 글라스",
  },
  pickup: {
    src: "/images/pickup.webp",
    width: 1600,
    height: 900,
    alt: "부산 전 지역 무료 픽업 차량",
  },
  location: {
    src: "/images/location.webp",
    width: 1600,
    height: 1200,
    alt: "해운대 고구려 룸싸롱 프런트 데스크",
  },

  /**
   * "선택하는 이유" 카드 네 장.
   *
   * 아직 파일이 없어도 됩니다. Reasons 가 파일 존재를 확인해서 없으면
   * 사진 자리를 비우고 글만 보여줍니다. 아래 경로에 3:2 비율(권장
   * 1200×800) 로 넣으면 코드를 고치지 않아도 바로 반영됩니다.
   */
  reasonPrice: {
    src: "/images/reason-price.webp",
    width: 1200,
    height: 800,
    alt: "방문 전 통화로 세팅 금액을 안내하는 모습",
  },
  reasonRoom: {
    src: "/images/reason-room.webp",
    width: 1200,
    height: 800,
    alt: "완전히 분리된 프라이빗 룸 입구",
  },
  reasonBottle: {
    src: "/images/reason-bottle.webp",
    width: 1200,
    height: 800,
    alt: "손님 앞에서 정품 주류를 개봉하는 모습",
  },
  reasonReady: {
    src: "/images/reason-ready.webp",
    width: 1200,
    height: 800,
    alt: "예약한 인원에 맞춰 미리 세팅해 둔 룸",
  },

  /**
   * 룸 안내 번호(01·02·03) 뒤에 아주 흐리게 깔리는 인물 사진.
   *
   * 장식입니다. 글을 읽는 데 방해가 되지 않도록 투명도를 낮추고 가장자리를
   * 둥글게 지워서 깝니다. 파일이 없으면 아무것도 깔리지 않습니다.
   *
   * **세로로 긴 비율(1:2)로 잘라 두세요.** 표시 상자가 세로로 길어서,
   * 가로로 넓은 사진을 넣으면 object-cover 가 양옆을 버립니다. 쓰는
   * 화소가 절반으로 줄어 흐릿해집니다.
   *
   * **사진을 갈아끼울 때는 파일명도 바꾸세요.** 같은 이름으로 덮어쓰면
   * next/image 가 최적화해 둔 옛 사진을 계속 내보냅니다. 서버 캐시는
   * 지울 수 있어도 손님 브라우저에 남은 것은 지울 수 없습니다.
   * (room-figure-* → room-side-* → room-tall-* 로 바뀐 것이 이 때문입니다.)
   */
  roomFigure1: {
    src: "/images/room-tall-1.webp",
    width: 760,
    height: 1520,
    alt: "",
  },
  roomFigure2: {
    src: "/images/room-tall-2.webp",
    width: 760,
    height: 1520,
    alt: "",
  },
  roomFigure3: {
    src: "/images/room-tall-3.webp",
    width: 760,
    height: 1520,
    alt: "",
  },
} as const satisfies Record<string, ImageSlot>;

export type ImageKey = keyof typeof images;
