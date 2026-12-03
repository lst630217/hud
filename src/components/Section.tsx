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
        * 좌우 여백이 같습니다. **한때 오른쪽만 넓혀 뒀는데 틀렸습니다.**
        *
        * 플로팅 버튼에 글자가 가린다고 섹션 래퍼 한 곳에서 비켜 두었고,
        * 그 결과 360px 에서 왼쪽 20 / 오른쪽 88 로 68px 기울었습니다.
        * 본문이 화면의 70% 로 줄고 모든 섹션이 왼쪽으로 쏠려 보입니다.
        * 640~1280px 에서는 기울기가 76px 였습니다.
        *
        * 전제가 틀렸습니다. 떠 있는 버튼은 스크롤하면 **어차피 모든
        * 본문이 그 아래를 지나갑니다.** 우측 여백을 예약해도 그것은
        * 막히지 않고, 화면만 늘 기울어 있습니다.
        *
        * 진짜로 막아야 하는 것은 **버튼 아래에 영구히 머무는 것**
        * 뿐입니다. 그것은 문서 맨 아래 한 줄이고 Footer.tsx 에서
        * 그 줄만 비켜 둡니다.
        */}
      <div className="relative z-10 container-page">
        {children}
      </div>
    </section>
  );
}
