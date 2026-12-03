type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  /**
   * 제목 태그.
   *
   * 홈은 히어로가 h1 을 갖고 섹션들은 h2 입니다. 그런데 게시판 목록
   * (/qna)에는 h1 이 하나도 없었습니다 — 검색엔진이 그 페이지의 주제를
   * 읽을 단서가 없습니다. 기본값은 그대로 h2 라 홈 여덟 섹션은
   * 영향받지 않습니다.
   */
  as?: "h1" | "h2";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  as: Tag = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "text-center" : "text-left"}>
      <p className="text-xs font-medium tracking-[0.35em] text-gold uppercase">
        {eyebrow}
      </p>
      {/**
       * 데스크탑에서 48px 까지 키웁니다. 36px 로 고정돼 있을 때는 모든
       * 섹션 제목이 본문 글자와 크게 다르지 않아 위계가 보이지 않았습니다.
       * 좁은 화면 하한은 26px 라 320px 에서도 두 줄을 넘지 않습니다.
       */}
      <Tag className="mt-4 font-serif text-[clamp(1.625rem,5vw,3rem)] leading-[1.15] font-semibold text-cream">
        {title}
      </Tag>
      <div
        className={`gold-rule mt-6 h-px w-24 ${centered ? "mx-auto" : ""}`}
        aria-hidden
      />
      {description ? (
        <p
          className={`mt-6 text-sm leading-8 text-muted sm:text-base ${
            centered ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
