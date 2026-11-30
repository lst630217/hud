import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { reasons } from "@/lib/site";

export default function Reasons() {
  return (
    <Section id="reasons">
      <SectionHeading
        eyebrow="Why choose us"
        title="고구려를 선택하는 이유"
        description="한 번 오신 분이 다시 찾아주시는 이유는 결국 기본에 있습니다."
      />

      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {reasons.map((reason, i) => (
          <Reveal key={reason.title} delay={i * 90}>
            <article className="h-full bg-ink-card p-7 sm:p-9">
              <div className="flex items-start gap-4">
                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                <div>
                  <h3 className="font-serif text-lg font-semibold text-cream sm:text-xl">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {reason.body}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
