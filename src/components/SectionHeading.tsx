type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "text-center" : "text-left"}>
      <p className="text-xs font-medium tracking-[0.35em] text-gold uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-serif text-[clamp(1.5rem,5.5vw,2.25rem)] leading-tight font-semibold text-cream">
        {title}
      </h2>
      <div
        className={`gold-rule mt-6 h-px w-24 ${centered ? "mx-auto" : ""}`}
        aria-hidden
      />
      {description ? (
        <p
          className={`mt-6 text-sm leading-7 text-muted sm:text-base ${
            centered ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
