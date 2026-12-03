/**
 * 분석 도구 설정값.
 *
 * 전환이 전화·카카오톡·문자·게시판 글쓰기 네 개인데, 어느 것이 몇 번
 * 눌리는지 기록하는 코드가 한 줄도 없었습니다. 측정이 없으면 SEO 작업을
 * 해도 효과를 확인할 방법이 없습니다.
 *
 * 값이 없으면 스크립트를 아예 넣지 않습니다. 설정 전에도 사이트는
 * 그대로 동작하고, 빈 gtag 호출로 콘솔이 더러워지지도 않습니다.
 *
 * 이름을 두 가지로 받는 것은 supabase.ts 와 같은 이유입니다. 다만
 * NEXT_PUBLIC_ 이 붙지 않은 이름도 **빌드할 때 정적 페이지에 박힙니다**
 * (홈이 프리렌더되므로). 배포처에 나중에 넣었다면 다시 배포해야 합니다.
 */
function pick(...names: string[]) {
  for (const n of names) {
    const v = process.env[n]?.trim();
    if (v) return v;
  }
  return undefined;
}

export type AnalyticsIds = {
  /** Google Analytics 4 측정 ID (G-XXXXXXXXXX) */
  ga?: string;
  /** 네이버 애널리틱스 ID */
  naver?: string;
};

export function analyticsIds(): AnalyticsIds {
  return {
    ga: pick("GA_MEASUREMENT_ID", "NEXT_PUBLIC_GA_MEASUREMENT_ID"),
    naver: pick("NAVER_ANALYTICS_ID", "NEXT_PUBLIC_NAVER_ANALYTICS_ID"),
  };
}

/**
 * 기록하는 전환 이름.
 *
 * GA4 에서 이 이름 그대로 "주요 이벤트(key event)" 로 표시하면 전환으로
 * 집계됩니다. 이름을 바꾸면 그동안 쌓인 기록과 끊기므로 바꾸지 마세요.
 */
export const CONVERSIONS = {
  call: "contact_call",
  kakao: "contact_kakao",
  sms: "contact_sms",
  qna: "qna_submit",
} as const;

export type ConversionName = (typeof CONVERSIONS)[keyof typeof CONVERSIONS];
