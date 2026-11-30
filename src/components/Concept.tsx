import Image from "next/image";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";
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
        {concepts.map((item, i) => {
          const image = images[item.image];

          return (
            <Reveal key={item.title} delay={i * 110}>
              <article className="group h-full overflow-hidden rounded-2xl border border-line bg-ink-card transition-colors hover:border-gold/50">
                <div className="relative aspect-3/2 overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-card via-ink-card/20 to-transparent" />
                </div>
                <div className="p-7 pt-5">
                  <h3 className="font-serif text-xl font-semibold text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {item.body}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
