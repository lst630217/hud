import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import type { Dictionary } from "@/lib/i18n";

export default function Notice({ d }: { d: Dictionary }) {
  const t = d.notice;

  return (
    <Section id="notice" tone="soft">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        align="left"
      />

      <div className="mt-12 divide-y divide-line border-y border-line">
        {t.items.map((notice, i) => (
          <Reveal key={notice.title} delay={i * 90}>
            <article className="flex flex-col gap-3 py-7 sm:flex-row sm:items-start sm:gap-8">
              <span className="w-fit rounded-full border border-gold/40 px-3 py-1 text-[11px] tracking-wider text-gold">
                {notice.tag}
              </span>
              <div className="flex-1">
                <h3 className="font-serif text-lg font-semibold text-cream">{notice.title}</h3>
                <p className="mt-2 text-sm leading-8 text-muted">{notice.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
