/**
 * 폰트는 next/font 대신 직접 서브셋한 파일을 씁니다.
 * 이유와 재생성 방법은 scripts/build-fonts.mjs 주석 참고.
 *
 * 선언 자체는 src/app/fonts.css 에 있고(자동 생성), 여기서는 첫 화면에
 * 바로 필요한 두 개만 미리 받도록 목록을 내보냅니다.
 */
export const PRELOAD_FONTS = [
  "/fonts/noto-sans-kr-400.woff2",
  "/fonts/noto-serif-kr-700.woff2",
] as const;
