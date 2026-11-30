import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { concepts } from "@/lib/site";

/** 모임 성격에 맞춘 룸 세팅 안내. */
export default function Concept() {
  return (
    <Section id="concept">
      <SectionHeading
        eyebrow="Room concept"
        title="자리에 맞춘 세팅"
        description="예약하실 때 모임 성격만 알려주시면, 룸·조명·음악 볼륨과 응대 방식을 미리 맞춰 준비해 드립니다."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {concepts.map((item, i) => (
          <Reveal key={item.title} delay={i * 110}>
            <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-ink-card p-7">
              <div
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-40 transition-opacity group-hover:opacity-100"
                aria-hidden
              />
              <h3 className="font-serif text-xl font-semibold text-cream">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
