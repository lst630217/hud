import Image from "next/image";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";
import type { Dictionary } from "@/lib/i18n";

const SLOTS = ["roomQuiet", "roomLively", "roomBusiness"] as const;

export default function Concept({ d }: { d: Dictionary }) {
  const t = d.concept;

  return (
    <Section id="concept">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {t.items.map((item, i) => {
          const image = images[SLOTS[i]];
          return (
            <Reveal key={item.title} delay={i * 110}>
              <article className="group h-full overflow-hidden rounded-2xl border border-line bg-ink-card transition-colors hover:border-gold/50">
                <div className="relative aspect-3/2 overflow-hidden">
                  <Image
                    src={image.src}
                    alt={`${d.brand.seoName} — ${item.title}`}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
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
