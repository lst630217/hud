import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  children: ReactNode;
  /** 교차 배경으로 섹션 간 경계를 만듭니다. */
  tone?: "base" | "soft";
  className?: string;
};

export default function Section({
  id,
  children,
  tone = "base",
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-(--header-h) py-16 sm:py-24 lg:py-28 ${
        tone === "soft" ? "bg-ink-soft" : "bg-ink"
      } ${className ?? ""}`}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}
