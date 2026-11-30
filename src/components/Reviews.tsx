/**
 * 현재 페이지에 노출되지 않습니다.
 *
 * 처음 참고한 외부 사이트의 후기를 그대로 가져온 상태였고, 없는 후기를
 * 지어낼 수는 없어 섹션을 내렸습니다. 실제 방문 후기가 모이면
 * src/lib/reviews.ts 를 채우고 page.tsx 에 <Reviews /> 를 다시 넣으면 됩니다.
 */
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { reviews } from "@/lib/reviews";

function Stars() {
  return (
    <div className="flex gap-0.5 text-gold" aria-label="별점 5점">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="size-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <Section id="reviews">
      <SectionHeading
        eyebrow="Reviews"
        title="방문 후기"
        description="실제 방문해 주신 분들이 남겨주신 이야기입니다."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review, i) => (
          <Reveal key={review.author} delay={i * 80}>
            <figure className="flex h-full flex-col rounded-2xl border border-line bg-ink-card p-7">
              <Stars />
              <blockquote className="mt-4 flex-1 text-sm leading-7 text-cream/85">
                {review.body}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line/70 pt-4">
                <span className="flex size-8 items-center justify-center rounded-full bg-gold/15 font-serif text-xs text-gold">
                  {review.author.slice(0, 1).toUpperCase()}
                </span>
                <span className="text-xs text-muted">{review.author}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
