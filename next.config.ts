import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  /**
   * 어느 경로에도 맞지 않는 주소의 404 화면을 직접 그립니다.
   *
   * 루트 레이아웃이 (ko)·(intl) 둘로 나뉘어 있어 공통 레이아웃으로
   * 404 를 조립할 수 없습니다. 이것을 켜지 않으면 /foobar 같은 주소에
   * 영어 기본 화면이 나가고, 거기 떨어진 손님은 돌아갈 길도 연락할
   * 길도 없습니다. (src/app/global-not-found.tsx)
   */
  experimental: {
    globalNotFound: true,
  },
  partialPrefetching: true,
  images: {
    /**
     * 기본값 75 외의 품질을 쓰려면 여기 적어 두어야 합니다.
     * 첫 화면 복도 사진에만 82 를 씁니다 — 대리석과 금속망의 결이
     * 75 에서 뭉개집니다.
     */
    qualities: [75, 82],
    /**
     * 기본 목록의 끝이 3840 이라, 2880화소 화면이 3840 을 고릅니다.
     * 히어로 원본이 3200px 이므로 그 요청은 **원본을 그대로 받는 것**
     * 이고 3200 을 넘는 화소에는 정보가 0입니다. 371KB 중 그 몫은
     * 선명도를 사는 돈이 아니라 버리는 돈입니다.
     *
     * 3200 을 넣어 선택지를 늘립니다. 선명도 손실은 없습니다.
     */
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3200],
  },
  turbopack: {
    // 상위 디렉터리(홈 폴더)의 package.json을 잡지 않도록 루트를 고정합니다.
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
