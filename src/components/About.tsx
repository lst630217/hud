import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import SideFigures from "@/components/SideFigures";
import { images } from "@/lib/images";
import type { Dictionary } from "@/lib/i18n";

/** 컷아웃 파일이 실제로 있을 때만 인물을 렌더합니다. */
function hasFigure(file: string) {
  return existsSync(join(process.cwd(), "public", "images", file));
}

export default function About({ d }: { d: Dictionary }) {
  const t = d.about;
  const hasLeft = hasFigure("figure-left.webp");
  const hasRight = hasFigure("figure-right.webp");
  const withFigures = hasLeft || hasRight;

  return (
    <Section
      id="about"
      tone="soft"
      className={withFigures ? "relative overflow-hidden" : undefined}
      /* 섹션 전체 폭 기준 좌우 끝에 인물을 붙입니다. */
      decoration={
        withFigures ? (
          <SideFigures hasLeft={hasLeft} hasRight={hasRight} />
        ) : null
      }
    >
      {/**
       * 인물은 컨테이너 바깥 여백에 놓입니다. 좁은 폭에서 살짝 겹치더라도
       * 카드가 불투명 배경을 갖고 있어 글자를 가리지 않습니다.
       */}
      <div className={withFigures ? "xl:px-[6rem] 2xl:px-0" : ""}>
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
          align="left"
        />

        {/* 사진에 더 넓은 쪽을 줍니다. 업장 사진이 이 페이지에서 가장
            설득력 있는 재료인데 화면의 27% 밖에 쓰지 않고 있었습니다. */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <div className="relative aspect-4/5 overflow-hidden rounded-3xl">
              <Image
                src={images.aboutSpace.src}
                alt={`${d.brand.seoName} — ${t.caption}`}
                width={images.aboutSpace.width}
                height={images.aboutSpace.height}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <p className="absolute inset-x-6 bottom-6 font-serif text-lg text-cream">
                {t.caption}
              </p>
            </div>
          </Reveal>

          {/**
           * 상자 세 개를 쌓는 대신 번호를 단 목록으로 풀었습니다. 테두리와
           * 배경을 지우면 사진이 더 또렷해지고, 같은 모양의 카드가 페이지에
           * 스물세 개나 반복되던 것도 줄어듭니다.
           */}
          <ul className="divide-y divide-line/70">
            {t.items.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={i * 110}>
                  <div className="flex gap-6 py-7 first:pt-0 sm:gap-8">
                    {/* shrink-0 이 없으면 좁은 칸에서 "0" 과 "1" 이 두 줄로 쪼개집니다. */}
                    <span className="shrink-0 font-serif text-2xl leading-none text-gold/60 tabular-nums sm:text-3xl">
                      0{i + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl font-semibold text-cream sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-muted sm:text-base sm:leading-8">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={360}>
          <div className="mt-12 rounded-2xl border border-line/70 bg-ink-soft/60 p-7 backdrop-blur-sm sm:p-9">
            <p className="text-xs tracking-[0.3em] text-gold uppercase">
              {t.occasionsLabel}
            </p>
            <p className="mt-4 text-sm leading-7 text-cream/80">
              {t.occasionsLead}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {t.occasions.map((label) => (
                <li
                  key={label}
                  className="rounded-full border border-line bg-ink-soft px-4 py-2 text-xs text-cream/85"
                >
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
