import Image from "next/image";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";
import type { Dictionary } from "@/lib/i18n";

export default function About({ d }: { d: Dictionary }) {
  const t = d.about;

  return (
    <Section id="about" tone="soft">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />

      <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1fr] lg:items-start">
        <Reveal>
          <div className="relative aspect-4/5 overflow-hidden rounded-2xl border border-line">
            <Image
              src={images.aboutSpace.src}
              alt={`${d.brand.seoName} — ${t.caption}`}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <p className="absolute inset-x-6 bottom-6 font-serif text-lg text-cream">
              {t.caption}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5">
          {t.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 110}>
              <article className="rounded-2xl border border-line bg-ink-card p-7 transition-colors hover:border-gold/50">
                <span className="font-serif text-sm text-gold">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-cream">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={360}>
        <div className="mt-12 rounded-2xl border border-line/70 p-7 sm:p-9">
          <p className="text-xs tracking-[0.3em] text-gold uppercase">{t.occasionsLabel}</p>
          <p className="mt-4 text-sm leading-7 text-cream/80">{t.occasionsLead}</p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {t.occasions.map((label) => (
              <li key={label} className="rounded-full border border-line bg-ink-soft px-4 py-2 text-xs text-cream/85">
                {label}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
