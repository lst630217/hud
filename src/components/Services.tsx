import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/lib/site";

export default function Services() {
  return (
    <Section id="service" tone="soft">
      <SectionHeading
        eyebrow="Service"
        title="서비스"
        description="방문부터 마무리까지 불편함이 없도록 준비해 둔 것들입니다."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 90}>
            <article className="flex h-full flex-col rounded-2xl border border-line bg-ink-card p-7">
              <span className="font-serif text-2xl text-gold/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-cream">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                {service.body}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
