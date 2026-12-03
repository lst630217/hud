import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  children: ReactNode;
  /** 교차 배경으로 섹션 간 경계를 만듭니다. */
  tone?: "base" | "soft";
  /**
   * 본문 컨테이너 바깥(섹션 전체 폭)에 깔리는 장식 레이어.
   * 좌우 끝에 붙는 인물 컷아웃처럼 컨테이너 여백을 넘어야 하는 요소에 씁니다.
   */
  decoration?: ReactNode;
  className?: string;
};

export default function Section({
  id,
  children,
  tone = "base",
  decoration,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-(--header-h) py-16 sm:py-24 lg:py-28 ${
        tone === "soft" ? "bg-ink-soft" : "bg-ink"
      } ${className ?? ""}`}
    >
      {decoration}
      {/**
        * 오른쪽 여백은 플로팅 전화·카톡 버튼 자리입니다.
        *
        * 그 버튼은 화면에 고정이라 스크롤과 무관하게 늘 우하단에
        * 앉아 있고, 1023px 이하에서는 본문 칸 안으로 60px 쯤 들어와
        * 글자를 상시 가립니다(360px 실측). 섹션마다 따로 땜질하지
        * 않도록 본문 래퍼 한 곳에서 비켜 둡니다.
        *
        * 76px = 버튼 64 + right-4(16) − 컨테이너 안쪽 여백 20 + 여유 16.
        * 1024px 부터는 본문 칸이 넓어 닿지 않으므로 되돌립니다.
        */}
      <div className="relative z-10 container-page pr-[76px] lg:pr-0">
        {children}
      </div>
    </section>
  );
}
