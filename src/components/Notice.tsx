import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { notices } from "@/lib/site";

export default function Notice() {
  return (
    <Section id="notice" tone="soft">
      <SectionHeading
        eyebrow="Notice"
        title="공지사항"
        description="방문 전 확인하시면 좋은 안내입니다."
        align="left"
      />

      <div className="mt-12 divide-y divide-line border-y border-line">
        {notices.map((notice, i) => (
          <Reveal key={notice.title} delay={i * 90}>
            <article className="flex flex-col gap-3 py-7 sm:flex-row sm:items-start sm:gap-8">
              <span className="w-fit rounded-full border border-gold/40 px-3 py-1 text-[11px] tracking-wider text-gold">
                {notice.tag}
              </span>
              <div className="flex-1">
                <h3 className="font-serif text-lg font-semibold text-cream">
                  {notice.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  {notice.body}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
