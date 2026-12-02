import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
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
