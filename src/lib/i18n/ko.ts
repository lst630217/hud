/**
 * 한국어 사전 — 다른 언어는 이 파일의 구조를 그대로 따릅니다.
 * 번역이 필요 없는 값(전화번호, 카카오톡 주소, 영업시간 숫자)은 src/lib/site.ts 에 있습니다.
 */
export const ko = {
  locale: "ko",
  /** <html lang> 과 OpenGraph locale */
  htmlLang: "ko",
  ogLocale: "ko_KR",
  label: "한국어",

  brand: {
    name: "해운대 고구려",
    seoName: "해운대 고구려 룸싸롱",
    latin: "Haeundae",
  },

  meta: {
    /**
     * 검색 결과에 그대로 노출되는 제목.
     *
     * 상호를 앞에 둡니다. "해운대 고구려 룸싸롱" 한 덩어리 안에 1순위
     * 키워드 세 개(해운대 고구려 / 고구려 룸싸롱 / 해운대 고구려 룸싸롱)가
     * 그대로 들어가고, 뒤에 남은 두 개를 붙여 다섯 개를 28자에 담습니다.
     * 앞서처럼 키워드만 파이프로 늘어놓으면 구글이 제목을 다시 써 버립니다.
     */
    title: "해운대 고구려 룸싸롱 | 해운대 룸싸롱·부산 룸싸롱",
    /** 하위 페이지가 생기면 쓸 접미사 */
    titleSuffix: "해운대 마린시티 프라이빗 룸",
    /** {phone} 은 실제 번호로 치환됩니다. */
    description:
      "해운대 고구려 룸싸롱 — 마린시티 프라이빗 룸. 부산 전 지역 무료 픽업, 방문 전 금액 안내, 룸마다 완전히 분리된 공간. PM 18:00~AM 05:00 연중무휴. 예약 문의 {phone}",
    keywords: [
      "해운대 고구려 룸싸롱",
      "해운대 룸싸롱",
      "해운대 고구려",
      "고구려 룸싸롱",
      "부산 룸싸롱",
      "해운대룸싸롱",
      "해운대 룸살롱",
      "해운대룸살롱",
      "해운대 룸쌀롱",
      "부산룸싸롱",
      "부산 룸살롱",
      "부산룸살롱",
      "해운대 룸",
      "해운대 프라이빗 룸",
      "해운대 접대",
      "해운대 회식",
      "해운대 생일파티",
      "부산 접대",
      "고구려 룸살롱",
      "고구려룸",
      "해운대 고구려룸",
      "부산 고구려룸",
      "마린시티 룸싸롱",
      "마린시티룸싸롱",
      "해운대 마린시티",
    ],
  },

  nav: [
    { href: "#about", label: "공간소개" },
    { href: "#concept", label: "룸 안내" },
    { href: "#service", label: "서비스" },
    { href: "#contact", label: "문의" },
    { href: "#location", label: "오시는 길" },
  ],

  header: {
    kakao: "카톡문의",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    mobileCall: "전화 예약",
    language: "언어",
  },

  hero: {
    tagline: "해운대의 밤,\n가장 조용한 자리.",
    subTagline:
      "마린시티 한가운데, 큰길에서 한 걸음 비껴난 자리에 있습니다. 번잡함 없이 일행과의 대화에만 집중하실 수 있도록 준비했습니다.",
    ctaCall: "예약문의",
    ctaKakao: "카톡 상담",
    stats: {
      hours: "영업시간",
      pickup: "픽업",
      pickupValue: "부산 전 지역 무료",
      reserve: "예약",
      reserveValue: "전화 · 카카오톡",
    },
  },

  about: {
    eyebrow: "About us",
    title: "해운대 고구려 룸싸롱 공간 소개",
    description:
      "조용히 머물다 갈 수 있는 자리를 만들었습니다. 분위기와 응대, 그리고 자리의 성격까지 함께 준비합니다.",
    caption: "해운대의 밤, 한 층 아래의 조용함",
    items: [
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
    ],
    occasionsLabel: "Occasions",
    occasionsLead: "이런 자리에 특히 많이 찾아주십니다.",
    occasions: ["생일 모임", "회식 · 단체", "비즈니스 자리", "오랜만의 지인"],
  },

  concept: {
    eyebrow: "Room concept",
    title: "해운대 룸싸롱, 자리에 맞춘 세팅",
    description:
      "예약하실 때 모임 성격만 알려주시면, 룸·조명·음악 볼륨과 응대 방식을 미리 맞춰 준비해 드립니다.",
    items: [
      {
        title: "둘셋이 조용히",
        body: "대화가 중심인 자리. 조명과 음악 볼륨을 낮춰 두고 맞이합니다.",
      },
      {
        title: "여럿이 즐겁게",
        body: "단체 모임에 맞춘 넓은 룸. 동선이 겹치지 않도록 좌석을 미리 배치합니다.",
      },
      {
        title: "격식 있는 자리",
        body: "접대처럼 흐트러지면 안 되는 자리. 응대 시점까지 미리 맞춰 둡니다.",
      },
    ],
  },

  reasons: {
    eyebrow: "Why choose us",
    title: "고구려를 선택하는 이유",
    description: "한 번 오신 분이 다시 찾아주시는 이유는 결국 기본에 있습니다.",
    banner: {
      eyebrow: "Welcome",
      title: "문 앞에서부터 시작합니다",
      body: "도착하시면 바로 룸으로 안내해 드립니다. 입구에서 두리번거리거나 기다리실 일이 없도록 준비해 두겠습니다.",
    },
    items: [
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
    ],
  },

  services: {
    eyebrow: "Service",
    title: "부산 전 지역 픽업과 이용 안내",
    description:
      "부산 룸싸롱을 찾아 멀리서 오시는 분들도 많아, 방문부터 마무리까지 불편함이 없도록 준비해 두었습니다.",
    banner: {
      eyebrow: "Free pickup",
      title: "부산 전 지역 무료 픽업",
      body: "출발지만 알려주시면 기사님이 모시러 갑니다. 예약 시 함께 말씀해 주세요.",
      cta: "픽업 요청하기",
    },
    items: [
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
    ],
  },

  notice: {
    eyebrow: "Notice",
    title: "공지사항",
    description: "방문 전 확인하시면 좋은 안내입니다.",
    items: [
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
    ],
  },

  contact: {
    eyebrow: "Contact",
    title: "해운대 고구려 예약 문의",
    description:
      "전화 한 통이면 가장 빠릅니다. 통화가 어려운 시간이라면 아래 폼이나 카카오톡으로 남겨주세요.",
    callNote: "영업시간 내 24시간 상담 가능",
    kakaoTitle: "카카오톡 오픈채팅 문의",
    kakaoNote: "비공개로 편하게 문의하실 수 있습니다",
    hoursLabel: "Hours",
    form: {
      name: "성함",
      namePlaceholder: "홍길동",
      phone: "연락처",
      phonePlaceholder: "010-0000-0000",
      visitAt: "방문 희망일시",
      visitAtPlaceholder: "예) 금요일 저녁 8시",
      people: "인원",
      peoplePlaceholder: "예) 4명",
      memo: "요청사항",
      memoPlaceholder: "픽업 출발지, 모임 성격, 원하시는 주류 등을 적어주세요.",
      submit: "문의 보내기",
      sending: "전송 중...",
      done: "문의가 접수되었습니다. 확인 후 바로 연락드리겠습니다.",
      error: "전송에 실패했습니다. 전화로 문의해 주세요.",
      privacy:
        "입력하신 정보는 예약 확인 목적으로만 사용되며, 처리 후 지체 없이 파기합니다. 급하신 경우 전화 또는 카카오톡으로 문의해 주세요.",
    },
  },

  location: {
    eyebrow: "Location",
    title: "오시는 길 · 해운대 마린시티",
    description:
      "해운대 마린시티에 있습니다. 부산 전 지역 무료 픽업도 가능하니 출발지만 알려주세요.",
    areaLabel: "Address",
    area: "부산 해운대구 마린시티",
    areaNote: "벽산e오렌지프라자 지하 1층입니다.",
    pickupLabel: "Pickup",
    pickupBody: "부산 전 지역 무료 픽업 · 예약 시 출발 위치를 알려주세요.",
    pickupNote: "기사님이 직접 모시러 가므로 길을 찾으실 필요가 없습니다.",
    hoursLabel: "Hours",
    hoursNote: "연중무휴 / 예약 권장",
    /** 구글맵 iframe 의 접근성 제목 */
    mapTitle: "해운대 고구려 룸싸롱 위치 지도",
    mapHl: "ko",
    ctaCall: "전화로 위치 안내받기",
    ctaKakao: "카톡으로 문의",
  },

  footer: {
    tagline: "해운대의 밤,\n가장 조용한 자리.",
    keywordLine: "해운대 룸싸롱 · 부산 룸싸롱 · 마린시티 프라이빗 룸",
    menuLabel: "Menu",
    menuAria: "푸터 메뉴",
    areaLabel: "주소",
    ownerLabel: "대표",
    phoneLabel: "연락처",
    hoursLabel: "영업시간",
    rights: "All rights reserved.",
    ageNotice:
      "19세 미만 청소년은 출입할 수 없습니다. 건전한 주류 문화를 위해 과도한 음주를 삼가 주세요.",
    /**
     * 키워드를 나열하는 대신 문장으로 둡니다.
     * 구글 스팸 정책은 "노리는 지역·업종을 늘어놓은 텍스트 덩어리"를
     * 키워드 스터핑의 예시로 직접 들고 있습니다.
     */
    summary:
      "해운대 마린시티에 자리한 고구려 룸싸롱입니다. 부산 전 지역에서 오시는 길이 " +
      "멀지 않도록 무료 픽업을 운영하고, 회식과 접대, 생일 모임처럼 자리의 성격에 " +
      "맞춰 룸과 세팅을 미리 준비해 둡니다. 룸마다 공간이 완전히 분리되어 있어 " +
      "옆자리 소리가 넘어오지 않습니다.",
  },

  floating: {
    call: "전화 상담",
    kakao: "카톡 문의",
  },

  promo: {
    eyebrow: "Event",
    title: "이른 시간 방문 혜택",
    lead: "저녁 7시 이전에 오시는 손님께 특별 할인을 드립니다.",
    highlight: "오후 7시 이전 방문 시 특별 할인",
    highlightNote: "월요일 ~ 토요일",
    footnote: "자세한 조건은 전화 또는 카카오톡으로 문의해 주세요.",
    kakao: "카톡 상담",
    hideToday: "오늘 하루 안 보기",
    close: "닫기",
  },
};

/** 다른 언어 사전은 이 구조를 그대로 따릅니다. */
export type Dictionary = typeof ko;
