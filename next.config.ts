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
     * 최댓값을 가장 큰 원본 폭(히어로 3200px)에 맞춥니다.
     *
     * **바이트를 줄이지는 않습니다.** next/image 는 요청 폭이 원본보다
     * 크면 원본에서 알아서 멈춥니다. 전에 w=3840 을 요청해도 돌아온
     * 것은 3200x1800 짜리 379,622 B 였고, w=3200 도 같은 379,622 B
     * 입니다. 한때 "업스케일 낭비를 막는다" 고 적어 두었는데 틀린
     * 전제였습니다 — 그런 낭비는 애초에 없었습니다.
     *
     * 그래도 두는 이유는 srcSet 라벨이 실제 받는 화소와 맞아 다음
     * 사람이 헷갈리지 않기 때문입니다.
     *
     * **3200px 보다 큰 원본을 넣으면 그 이미지는 3200 에서 잘립니다.**
     * 더 큰 사진을 쓸 일이 생기면 이 목록부터 늘리세요.
     *
     * 바이트를 정말 줄이려면 손댈 곳은 sizes 입니다. 히어로를
     * 2048 로 상한하면 379,622 -> 225,834 B (-150KB) 입니다. 다만
     * 2880화소 화면에서 늘려 쓰게 되므로 선명도와의 거래입니다.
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
