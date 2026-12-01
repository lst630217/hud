import type { Dictionary } from "./ko";

/** 日本語辞書 — 構成は ko.ts と同一です。 */
export const ja: Dictionary = {
  locale: "ja",
  htmlLang: "ja",
  ogLocale: "ja_JP",
  label: "日本語",

  brand: {
    name: "海雲台 高句麗",
    seoName: "海雲台 高句麗 ルームサロン",
    latin: "Haeundae",
  },

  meta: {
    title: "海雲台 高句麗 | 海雲台 ルームサロン | 釜山 ルームサロン",
    titleSuffix: "海雲台マリンシティのプライベートルーム",
    description:
      "海雲台マリンシティのプライベートルーム。釜山全域の無料送迎、ご来店前の料金案内、完全個室。PM 18:00~AM 05:00 年中無休。ご予約 {phone}",
    keywords: [
      "海雲台 ルームサロン",
      "釜山 ルームサロン",
      "海雲台 高句麗",
      "高句麗 ルームサロン",
      "海雲台 個室",
      "釜山 個室 バー",
      "釜山 ラウンジ",
      "海雲台 ラウンジ",
      "釜山 接待",
      "海雲台 接待",
      "釜山 飲み屋 個室",
      "釜山 夜遊び",
      "海雲台 夜遊び",
      "プサン ルームサロン",
      "ヘウンデ ルームサロン",
      "釜山 カラオケ 個室",
      "海雲台 誕生日 パーティー",
      "釜山 送迎 無料",
      "マリンシティ ルームサロン",
      "海雲台 マリンシティ",
    ],
  },

  nav: [
    { href: "#about", label: "店舗紹介" },
    { href: "#concept", label: "ルーム案内" },
    { href: "#service", label: "サービス" },
    { href: "#contact", label: "お問い合わせ" },
    { href: "#location", label: "アクセス" },
  ],

  header: {
    kakao: "カカオ相談",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
    mobileCall: "電話予約",
    language: "言語",
  },

  hero: {
    tagline: "海雲台の夜、\nいちばん静かな席。",
    subTagline:
      "マリンシティの中心、大通りから一歩入った場所にあります。騒がしさを気にせず、お連れ様との会話だけに集中していただけます。",
    ctaCall: "予約・お問い合わせ",
    ctaKakao: "カカオ相談",
    stats: {
      hours: "営業時間",
      pickup: "送迎",
      pickupValue: "釜山全域 無料",
      reserve: "予約",
      reserveValue: "電話 · カカオトーク",
    },
  },

  about: {
    eyebrow: "About us",
    title: "店舗紹介",
    description:
      "静かに過ごしていただける席をご用意しました。雰囲気と接客、そしてお席の性格まで合わせて整えます。",
    caption: "海雲台の夜、一階下の静けさ",
    items: [
      {
        title: "騒がしくない空間",
        body: "隣の声が届かないようルームを完全に分離しました。声を張らなくても会話が続きます。",
      },
      {
        title: "言わなくても伝わる接客",
        body: "お席の流れを見て動きます。必要なときだけ伺い、それ以外はお邪魔しません。",
      },
      {
        title: "お席に合わせた準備",
        body: "お集まりの性格を事前にお知らせいただければ、ルームとセッティングを整えてお待ちします。到着してから選ぶ手間はありません。",
      },
    ],
    occasionsLabel: "Occasions",
    occasionsLead: "こうしたお席でよくご利用いただいています。",
    occasions: [
      "誕生日のお祝い",
      "会食 · 団体",
      "ビジネスの席",
      "久しぶりの再会",
    ],
  },

  concept: {
    eyebrow: "Room concept",
    title: "お席に合わせたセッティング",
    description:
      "ご予約の際にお集まりの性格をお知らせいただければ、ルーム・照明・音量・接客の仕方まで合わせてご用意します。",
    items: [
      {
        title: "少人数で静かに",
        body: "会話が中心のお席。照明と音量を落としてお迎えします。",
      },
      {
        title: "大人数で賑やかに",
        body: "団体向けの広いルーム。動線が重ならないよう席を事前に配置します。",
      },
      {
        title: "格式のある席",
        body: "接待のように崩せない席。お声がけのタイミングまで事前に合わせます。",
      },
    ],
  },

  reasons: {
    eyebrow: "Why choose us",
    title: "高句麗が選ばれる理由",
    description:
      "一度お越しになった方が再び訪ねてくださる理由は、結局のところ基本にあります。",
    banner: {
      eyebrow: "Welcome",
      title: "扉の前から始まります",
      body: "ご到着後すぐにルームへご案内します。入口で迷ったりお待たせしたりすることのないよう整えておきます。",
    },
    items: [
      {
        title: "料金を先にお伝えします",
        body: "ご来店前のお電話でセッティング料金を正確にご案内します。着席後に金額が変わることはありません。",
      },
      {
        title: "ルームごとに完全個室",
        body: "独立した空間なので、外からの視線や隣室の音が届きません。",
      },
      {
        title: "正規品のみ、目の前で開栓",
        body: "すべてのお酒は正規品で、セッティング前の開栓をその場でご確認いただけます。",
      },
      {
        title: "ご予約どおりに準備",
        body: "お集まりの性格と人数に合わせてルームを事前に確保します。到着してお待たせすることはありません。",
      },
    ],
  },

  services: {
    eyebrow: "Service",
    title: "サービス",
    description:
      "ご来店からお見送りまで、不便のないよう整えているものです。",
    banner: {
      eyebrow: "Free pickup",
      title: "釜山全域 無料送迎",
      body: "出発地をお知らせいただければドライバーがお迎えに上がります。ご予約の際にお申し付けください。",
      cta: "送迎を依頼する",
    },
    items: [
      {
        title: "無料送迎",
        body: "釜山全域 無料送迎。ご予約時に出発地をお知らせいただければお迎えに上がります。",
      },
      {
        title: "プライベートルーム",
        body: "ルームごとに独立した空間なので、人目を気にせずご利用いただけます。",
      },
      {
        title: "営業時間",
        body: "PM 18:00 ~ AM 05:00、年中無休で営業しています。",
      },
      {
        title: "早い時間の特典",
        body: "18:30 ~ 19:00 のご来店で別途特典をご用意しています。",
      },
    ],
  },

  notice: {
    eyebrow: "Notice",
    title: "お知らせ",
    description: "ご来店前にご確認いただきたい内容です。",
    items: [
      {
        tag: "EVENT",
        title: "19時前のご来店割引",
        body: "月曜日 ~ 土曜日、19時より前にお越しのお客様に割引を適用します。",
      },
      {
        tag: "予約",
        title: "週末は早めのご予約を",
        body: "週末と連休はルームが早く埋まります。お電話またはカカオトークで事前にご予約ください。",
      },
      {
        tag: "送迎",
        title: "釜山全域 無料送迎",
        body: "追加料金なしでお迎えに上がります。ご予約時に出発地をお知らせください。",
      },
    ],
  },

  contact: {
    eyebrow: "Contact",
    title: "お問い合わせ · ご予約",
    description:
      "お電話が最も早くご案内できます。お電話が難しいお時間は、下のフォームかカカオトークへお寄せください。",
    callNote: "営業時間内は24時間ご相談いただけます",
    kakaoTitle: "カカオトーク オープンチャット",
    kakaoNote: "非公開で気軽にお問い合わせいただけます",
    hoursLabel: "Hours",
    form: {
      name: "お名前",
      namePlaceholder: "山田 太郎",
      phone: "ご連絡先",
      phonePlaceholder: "090-0000-0000",
      visitAt: "ご希望日時",
      visitAtPlaceholder: "例）金曜 20時",
      people: "人数",
      peoplePlaceholder: "例）4名",
      memo: "ご要望",
      memoPlaceholder:
        "送迎の出発地、お集まりの性格、ご希望のお酒などをご記入ください。",
      submit: "送信する",
      sending: "送信中...",
      done: "お問い合わせを受け付けました。確認のうえすぐにご連絡いたします。",
      error: "送信に失敗しました。お電話でお問い合わせください。",
      privacy:
        "ご入力いただいた情報は予約確認の目的にのみ使用し、処理後すみやかに破棄します。お急ぎの場合はお電話またはカカオトークへご連絡ください。",
    },
  },

  location: {
    eyebrow: "Location",
    title: "アクセス",
    description:
      "海雲台マリンシティにございます。釜山全域の無料送迎も可能ですので、出発地をお知らせください。",
    areaLabel: "Address",
    area: "釜山広域市 海雲台区 マリンシティ",
    areaNote: "ピョクサン e オレンジプラザ 地下1階です。",
    pickupLabel: "Pickup",
    pickupBody: "釜山全域 無料送迎 · ご予約時に出発地をお知らせください。",
    pickupNote:
      "ドライバーが直接お迎えに上がりますので、道を探していただく必要はありません。",
    hoursLabel: "Hours",
    hoursNote: "年中無休 / ご予約をおすすめします",
    mapTitle: "海雲台 高句麗 ルームサロン 所在地の地図",
    mapHl: "ja",
    ctaCall: "電話で場所を聞く",
    ctaKakao: "カカオで問い合わせ",
  },

  footer: {
    tagline: "海雲台の夜、\nいちばん静かな席。",
    keywordLine: "海雲台 ルームサロン · 釜山 ルームサロン · マリンシティ プライベートルーム",
    menuLabel: "Menu",
    menuAria: "フッターメニュー",
    areaLabel: "住所",
    ownerLabel: "代表",
    phoneLabel: "連絡先",
    hoursLabel: "営業時間",
    rights: "All rights reserved.",
    ageNotice:
      "19歳未満の方はご入店いただけません。健全な飲酒文化のため、過度な飲酒はお控えください。",
    footerKeywords: [
      "海雲台 ルームサロン",
      "釜山 ルームサロン",
      "海雲台 高句麗",
      "高句麗 ルームサロン",
      "海雲台 個室",
      "釜山 ラウンジ",
      "釜山 接待",
      "海雲台 接待",
      "釜山 送迎 無料",
      "海雲台 誕生日 パーティー",
      "マリンシティ ルームサロン",
    ],
  },

  floating: {
    call: "電話相談",
    kakao: "カカオ相談",
  },

  promo: {
    eyebrow: "Event",
    title: "早い時間のご来店特典",
    lead: "19時より前にお越しのお客様に特別割引をご用意しています。",
    highlight: "19時前のご来店で特別割引",
    highlightNote: "月曜日 ~ 土曜日",
    footnote:
      "詳しい条件はお電話またはカカオトークでお問い合わせください。",
    kakao: "カカオ相談",
    hideToday: "今日は表示しない",
    close: "閉じる",
  },
};
