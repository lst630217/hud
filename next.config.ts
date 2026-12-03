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
