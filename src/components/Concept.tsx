import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import SplitRow from "@/components/SplitRow";
import { images } from "@/lib/images";
import type { Dictionary } from "@/lib/i18n";

const SLOTS = ["roomQuiet", "roomLively", "roomBusiness"] as const;

export default function Concept({ d }: { d: Dictionary }) {
  const t = d.concept;

  return (
    <Section id="concept">
      {/* 사진이 좌우로 번갈아 오므로 제목도 왼쪽에서 시작합니다. */}
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        align="left"
      />

      <div className="mt-14 space-y-16 sm:mt-16 lg:space-y-20">
        {t.items.map((item, i) => (
          <SplitRow
            key={item.title}
            image={images[SLOTS[i]]}
            alt={`${d.brand.seoName} — ${item.title}`}
            index={i}
            label={String(i + 1).padStart(2, "0")}
            title={item.title}
            body={item.body}
          />
        ))}
      </div>
    </Section>
  );
}
