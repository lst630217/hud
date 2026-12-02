import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import SplitRow from "@/components/SplitRow";
import { images } from "@/lib/images";
import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Dictionary } from "@/lib/i18n";

const SLOTS = ["roomQuiet", "roomLively", "roomBusiness"] as const;

/** 번호 뒤에 흐리게 깔 인물 사진. 순서는 위 SLOTS 와 같습니다. */
const FIGURES = ["roomFigure1", "roomFigure2", "roomFigure3"] as const;

/**
 * 파일이 실제로 있을 때만 넘깁니다.
 *
 * 없는 파일을 next/image 에 넘기면 깨진 이미지가 그대로 노출됩니다.
 * public/images 에 넣는 순간 코드를 고치지 않아도 반영됩니다.
 */
function figureFor(i: number) {
  const slot = images[FIGURES[i]];
  if (!slot) return undefined;
  return existsSync(join(process.cwd(), "public", slot.src)) ? slot : undefined;
}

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
            figure={figureFor(i)}
            title={item.title}
            body={item.body}
          />
        ))}
      </div>
    </Section>
  );
}
