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
      <div className="relative z-10 container-page">{children}</div>
    </section>
  );
}
