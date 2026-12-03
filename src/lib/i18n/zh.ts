import type { Dictionary } from "./ko";

/** 简体中文词典 — 结构与 ko.ts 完全一致。 */
export const zh: Dictionary = {
  locale: "zh",
  htmlLang: "zh-Hans",
  ogLocale: "zh_CN",
  label: "中文",

  brand: {
    name: "海云台 高句丽",
    seoName: "海云台 高句丽 商务俱乐部",
    latin: "Haeundae",
    aka: [
      "海云台高句丽",
      "海云台 高句丽 夜店",
      "海云台高句丽夜店",
      "高句丽 夜店",
      "高句丽夜店",
    ],
  },

  meta: {
    title: "海云台 高句丽 夜店 | 海云台·釜山 夜店",
    titleSuffix: "海云台 Marine City 包厢",
    description:
      "海云台 高句丽 夜店 — Marine City 私密包厢。釜山全域免费接送，到店前明确报价，每间包厢完全独立。全年无休。预订 {phone}",
    keywords: [
      "海云台 夜店",
      "釜山 夜店",
      "海云台 高句丽",
      "高句丽 俱乐部",
      "海云台 包厢",
      "釜山 包厢",
      "釜山 商务招待",
      "海云台 商务招待",
      "釜山 酒吧 包厢",
      "海云台 酒吧",
      "釜山 夜生活",
      "海云台 夜生活",
      "釜山 KTV 包厢",
      "海云台 生日 派对",
      "釜山 免费 接送",
      "釜山 聚会 场所",
      "Marine City 夜店",
      "海云台 Marine City",
    ],
  },

  nav: [
    { href: "#about", label: "场所介绍" },
    { href: "#concept", label: "包厢介绍" },
    { href: "#service", label: "服务" },
    { href: "#contact", label: "咨询预订" },
    { href: "#location", label: "位置" },
  ],

  header: {
    kakao: "KakaoTalk 咨询",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    mobileCall: "电话预订",
    /** 로고 링크를 읽어 주는 기계에 "어디로 가는지" 를 알려줍니다. */
    home: "首页",
    language: "语言",
  },

  hero: {
    tagline: "海云台的夜晚，\n最安静的一席。",
    subTagline:
      "位于 Marine City 中心，稍稍偏离大路。没有喧闹，让您只专注于与同伴的交谈。",
    ctaCall: "预订咨询",
    ctaKakao: "KakaoTalk 咨询",
    stats: {
      hours: "营业时间",
      pickup: "接送",
      pickupValue: "釜山全域免费",
      reserve: "预订",
      reserveValue: "电话 · KakaoTalk",
    },
  },

  about: {
    eyebrow: "About us",
    title: "海云台 高句丽 夜店 场所介绍",
    description:
      "我们准备了可以安静停留的位置。从氛围、接待到聚会的性质，都为您一并安排。",
    caption: "海云台的夜，楼下一层的安静",
    items: [
      {
        title: "不喧闹的空间",
        body: "包厢完全隔开，邻座的声音不会传过来。无需提高嗓门也能顺畅交谈。",
      },
      {
        title: "无需开口的周到接待",
        body: "我们看场面的节奏行动。需要时才进入，其余时间绝不打扰。",
      },
      {
        title: "按场合预先准备",
        body: "提前告知聚会性质，我们会把包厢与摆台准备好等候。到店后无需再做选择。",
      },
    ],
    occasionsLabel: "Occasions",
    occasionsLead: "这些场合的客人尤其多。",
    occasions: ["生日聚会", "聚餐 · 团体", "商务场合", "久别重逢"],
  },

  concept: {
    eyebrow: "Room concept",
    title: "海云台 夜店，按场合定制的摆台",
    description:
      "预订时只需告知聚会性质，我们会提前调整好包厢、灯光、音量与接待方式。",
    items: [
      {
        title: "两三人安静相聚",
        body: "以交谈为主的场合。灯光与音量都会调低后迎接您。",
      },
      {
        title: "多人热闹聚会",
        body: "适合团体的宽敞包厢。座位提前安排，动线互不干扰。",
      },
      {
        title: "正式场合",
        body: "商务招待这类不容疏忽的场合，连进场时机都提前对好。",
      },
    ],
  },

  reasons: {
    eyebrow: "Why choose us",
    title: "选择 海云台 高句丽 的理由",
    description: "来过一次的客人再次光临，原因终究在于基本功。",
    banner: {
      eyebrow: "Welcome",
      title: "从门口就已开始",
      body: "抵达后立即引导您进入包厢。不会让您在门口张望或等待。",
    },
    items: [
      {
        title: "先把价格说清楚",
        body: "到店前通过电话准确告知摆台费用。落座后不会出现金额变动。",
      },
      {
        title: "每间包厢完全独立",
        body: "独立空间，外部视线与隔壁噪音都不会打扰您。",
      },
      {
        title: "只用正品，当面开瓶",
        body: "所有酒水均为正品，摆台前可亲自确认开瓶。",
      },
      {
        title: "按预订如实准备",
        body: "根据聚会性质与人数提前留好包厢。到店无需等位。",
      },
    ],
  },

  services: {
    eyebrow: "Service",
    title: "釜山全域接送与使用说明",
    description:
      "不少客人是从釜山各处特地赶来的夜店常客，从进门到离开，我们都已提前安排妥当。",
    banner: {
      eyebrow: "Free pickup",
      title: "釜山全域免费接送",
      body: "只需告知出发地，司机便会前往接您。预订时一并说明即可。",
      cta: "申请接送",
    },
    items: [
      {
        title: "免费接送",
        body: "釜山全域免费接送。预订时告知出发地，我们即前往迎接。",
      },
      {
        title: "私密包厢",
        body: "每间包厢都是独立空间，不受外部视线打扰。",
      },
      {
        title: "营业时间",
        body: "PM 18:00 ~ AM 05:00，全年无休。",
      },
      {
        title: "早到优惠",
        body: "18:30 ~ 19:00 之间到店可享受额外优惠。",
      },
    ],
  },

  notice: {
    eyebrow: "Notice",
    title: "公告",
    description: "到店前建议先了解以下内容。",
    items: [
      {
        tag: "EVENT",
        title: "19 点前到店优惠",
        body: "周一至周六，19 点之前到店的客人可享受折扣。",
      },
      {
        tag: "预订",
        title: "周末请提前预订",
        body: "周末及假期包厢很早就会订满。请通过电话或 KakaoTalk 提前预订。",
      },
      {
        tag: "接送",
        title: "釜山全域免费接送",
        body: "不收取任何额外费用。预订时请一并告知出发地点。",
      },
    ],
  },

  contact: {
    eyebrow: "Contact",
    title: "海云台 高句丽 预订咨询",
    description:
      "一通电话最快。若不方便通话，请通过下方表单或 KakaoTalk 留言。",
    callNote: "营业时间内 24 小时可咨询",
    kakaoTitle: "KakaoTalk 开放聊天咨询",
    smsCta: "发短信咨询",
    smsTitle: "通过短信咨询",
    smsNote: "不方便通话时 — 内容已为您填好",
    smsBody:
      "[海云台 高句丽 预订咨询]\n姓名:\n期望时间:\n人数:\n接送出发地:\n其他要求:",
    kakaoNote: "可匿名、无压力地咨询",
    hoursLabel: "Hours",
    form: {
      name: "姓名",
      namePlaceholder: "张伟",
      phone: "联系方式",
      phonePlaceholder: "010-0000-0000",
      visitAt: "希望到店时间",
      visitAtPlaceholder: "例）周五晚上 8 点",
      people: "人数",
      peoplePlaceholder: "例）4 位",
      memo: "需求说明",
      memoPlaceholder: "请填写接送出发地、聚会性质、希望的酒水等。",
      submit: "发送咨询",
      sending: "发送中...",
      done: "咨询已收到。确认后会尽快与您联系。",
      error: "发送失败。请改用电话咨询。",
      privacy:
        "您填写的信息仅用于确认预订，处理完成后会立即销毁。如有急事，请通过电话或 KakaoTalk 联系。",
    },
  },

  location: {
    eyebrow: "Location",
    title: "位置 · 海云台 Marine City",
    description:
      "位于海云台 Marine City。釜山全域均可免费接送，只需告知出发地即可。",
    areaLabel: "Address",
    area: "釜山广域市 海云台区 Marine City",
    areaNote: "大宇 World Mark 海云台 大厦。",
    areaServed: { city: "釜山广域市", district: "海云台区" },
    pickupLabel: "Pickup",
    pickupBody: "釜山全域免费接送 · 预订时请告知出发地点。",
    pickupNote: "司机会直接前往迎接，您无需自行找路。",
    hoursLabel: "Hours",
    hoursNote: "全年无休 / 建议提前预订",
    mapTitle: "海云台 高句丽 商务俱乐部 位置地图",
    mapHl: "zh-CN",
    ctaCall: "致电询问位置",
    ctaKakao: "KakaoTalk 咨询",
  },

  footer: {
    tagline: "海云台的夜晚，\n最安静的一席。",
    keywordLine: "海云台 夜店 · 釜山 夜店 · Marine City 私密包厢",
    menuLabel: "菜单",
    menuAria: "页脚菜单",
    areaLabel: "地址",
    ownerLabel: "负责人",
    phoneLabel: "联系方式",
    hoursLabel: "营业时间",
    rights: "All rights reserved.",
    ageNotice:
      "未满 19 周岁禁止入内。为了健康的饮酒文化，请勿过量饮酒。",
    summary:
      "高句丽位于海云台 Marine City。我们为釜山全域的客人提供免费接送，" +
      "并会根据聚会性质——商务招待、公司聚餐或生日派对——提前备好包厢与布置。" +
      "每个包厢都是完全独立的空间，隔壁的声音不会传过来。",
  },

  floating: {
    call: "电话咨询",
    kakao: "KakaoTalk",
  },

  promo: {
    eyebrow: "Event",
    title: "早到优惠",
    lead: "19 点之前到店的客人可享受特别折扣。",
    highlight: "19 点前到店享特别折扣",
    highlightNote: "周一至周六",
    footnote: "详细条件请通过电话或 KakaoTalk 咨询。",
    kakao: "KakaoTalk 咨询",
    hideToday: "今日不再显示",
    close: "关闭",
  },

  /**
   * 咨询留言板。
   *
   * 提问与回复的正文仅有韩语。这里只有包裹留言板的界面文字，
   * 正文不作翻译。
   */
  qna: {
    eyebrow: "Q&A",
    title: "咨询留言板",
    description:
      "这里是客人常问的问题与回复。急事请致电或通过 KakaoTalk 联系，回复最快。",
    empty: "目前还没有公开的咨询。",
    loading: "加载中…",
    /** DB 가 대답하지 않을 때. "없는 글" 과 다릅니다 — 404 가 아닙니다. */
    loadError: "无法加载内容。请稍后再试。",
    back: "返回列表",
    waiting: "正在准备回复。",
    answerLabel: "回复",
    questionLabel: "咨询内容",
    listCta: "查看留言板",
    answered: "已回复",
    today: "今日提问",
    detail: "查看详情",
    viewAll: "查看全部 →",
    countPrefix: "共",
    countSuffix: "条咨询",
    writeTitle: "留下咨询",
    writeLead:
      "这是公开留言板。请勿填写电话号码、住址等个人信息；预订这类涉及个人信息的内容，请致电或通过 KakaoTalk 联系。",
    writeName: "姓名",
    writeNamePlaceholder: "留空将以匿名发布",
    writeBody: "咨询内容",
    writeBodyPlaceholder: "例）周五晚上六位可以吗",
    writeSubmit: "发布",
    writeSending: "发布中...",
    writeDone: "咨询已发布。我们确认后会回复您。",
    writeError: "发布失败。请稍后重试，或致电咨询。",
    writeTooShort: "请填写咨询内容。",
    prev: "上一页",
    next: "下一页",
    pending: "待回复",
  },
};
