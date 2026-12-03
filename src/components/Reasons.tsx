import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";
import type { Dictionary } from "@/lib/i18n";

/** 네 장의 카드가 쓰는 사진. 사전의 items 순서와 같습니다. */
const SLOTS = [
  "reasonPrice",
  "reasonRoom",
  "reasonBottle",
  "reasonReady",
] as const;

/**
 * 파일이 실제로 있을 때만 사진을 렌더합니다.
 *
 * 없는 파일을 next/image 에 넘기면 깨진 이미지가 그대로 노출됩니다.
 * 사진이 준비되기 전에도 카드가 멀쩡해 보여야 하므로, 없으면 숫자만
 * 큼직하게 둔 자리로 대신합니다. public/images 에 파일을 넣는 순간
 * 코드를 고치지 않아도 사진이 들어갑니다.
 */
function hasImage(src: string) {
  return existsSync(join(process.cwd(), "public", src));
}

export default function Reasons({ d }: { d: Dictionary }) {
  const t = d.reasons;

  return (
    <Section id="reasons">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <Reveal>
        {/**
         * 글자를 사진 위에 겹치는 것은 **1024px 부터만** 합니다.
         *
         * 한때 640px(sm)부터 겹쳤는데 그 폭이 가장 나빴습니다. 글 상자가
         * max-w-md 448px 고정이라, 사진이 좁을수록 글이 차지하는 비율이
         * 커집니다. 640px 에서 92.4% 까지 가는데 그라디언트 보호는 80%
         * 에서 끝나므로 뒤쪽 글자가 사진 위에 맨살로 올라갔습니다.
         * eyebrow 화소의 9.07% 가 4.5:1 미달이고 **최솟값이 1.00:1**,
         * 글자와 배경이 완전히 같은 밝기였습니다. WCAG 1.4.3 실패입니다.
         *
         * 정지점을 미루는 것으로는 닫히지 않습니다. 448px 을 0.55 구간
         * (60%) 안에 넣으려면 사진이 747px 이상이어야 하고, 그러려면
         * 뷰포트가 약 910px 부터입니다. 그 아래는 구조가 막습니다.
         *
         * 그래서 640~1023px 은 사진 아래에 글 상자를 쌓습니다. 실측
         * 미달 0%, 1024px 이상 겹침도 0% 입니다. 태블릿에서 인상이
         * 바뀌지만 1.00:1 은 취향 문제가 아닙니다.
         */}
        <div className="mt-12 overflow-hidden rounded-3xl sm:mt-14 lg:relative">
          <div className="relative aspect-16/10 lg:aspect-21/9">
            <Image
              src={images.welcome.src}
              alt={`${d.brand.seoName} — ${t.banner.title}`}
              width={images.welcome.width}
              height={images.welcome.height}
              sizes="(min-width: 1024px) 70vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* 가로 그라디언트는 겹침과 함께 1024px 부터입니다. 그 아래는
                글이 사진 밖에 있으므로 세로 한 겹만 둡니다. 정지점을
                0.55 60% / 0.2 80% 로 늘려 둔 것은 그대로 둡니다 —
                1024px 이상에서 글 상자가 사진 폭의 44% 안에 들어옵니다. */}
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,7,10,0.95),rgba(7,7,10,0.15))] lg:bg-[linear-gradient(to_right,rgba(7,7,10,0.94),rgba(7,7,10,0.55)_60%,rgba(7,7,10,0.2)_80%,transparent)]" />
          </div>

          <div className="flex flex-col gap-3 bg-ink-card p-6 sm:p-10 lg:absolute lg:inset-y-0 lg:left-0 lg:max-w-md lg:justify-center lg:bg-transparent">
            <p className="text-xs tracking-[0.3em] text-gold uppercase">
              {t.banner.eyebrow}
            </p>
            <p className="font-serif text-xl leading-snug font-semibold text-cream sm:text-2xl">
              {t.banner.title}
            </p>
            <p className="text-sm leading-8 text-cream/75">{t.banner.body}</p>
          </div>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2 lg:gap-8">
        {t.items.map((reason, i) => {
          const image = images[SLOTS[i]];
          const withPhoto = hasImage(image.src);
          const no = String(i + 1).padStart(2, "0");

          return (
            <Reveal key={reason.title} delay={i * 90}>
              <article className="group h-full overflow-hidden rounded-3xl border border-line bg-ink-card transition-colors hover:border-gold/45">
                {/**
                 * 사진이 있으면 3:2 를 그대로 쓰고, 없으면 자리를 낮춥니다.
                 * 빈 3:2 는 카드의 절반을 어두운 공백으로 만들어 "아직
                 * 안 만든 화면" 처럼 보입니다. 파일을 넣는 순간 원래
                 * 비율로 돌아옵니다.
                 */}
                <div
                  className={`relative overflow-hidden bg-ink-soft ${
                    withPhoto ? "aspect-3/2" : "aspect-[5/1]"
                  }`}
                >
                  {withPhoto ? (
                    <Image
                      src={image.src}
                      alt={`${d.brand.seoName} — ${reason.title}`}
                      width={image.width}
                      height={image.height}
                      sizes="(min-width: 640px) 45vw, 100vw"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  ) : (
                    /* 사진이 들어오기 전 자리. 비어 보이지 않게 금색 광원을 깝니다. */
                    <div
                      className="absolute inset-0 bg-[radial-gradient(120%_90%_at_20%_0%,rgba(201,162,92,0.16),transparent_65%)]"
                      aria-hidden
                    />
                  )}

                  {/* 아래쪽을 눌러 숫자와 본문이 사진에 묻히지 않게 합니다. */}
                  <div
                    className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink-card),rgba(20,20,28,0.25)_45%,transparent)]"
                    aria-hidden
                  />

                  {/* 왼쪽 들여쓰기를 아래 글 상자(px-7 sm:px-9)와 맞춥니다.
                      left-7 로 고정해 두어 640px 이상에서 번호만 8px
                      안쪽으로 들어가 세로 기준선이 어긋났습니다. */}
                  <span className="absolute bottom-4 left-7 font-serif text-4xl leading-none text-gold/75 tabular-nums sm:left-9 sm:text-5xl">
                    {no}
                  </span>
                </div>

                <div className="px-7 pt-5 pb-8 sm:px-9 sm:pb-9">
                  <h3 className="font-serif text-xl leading-snug font-semibold text-cream sm:text-2xl">
                    {reason.title}
                  </h3>
                  <div className="gold-rule mt-4 h-px w-12" aria-hidden />
                  <p className="mt-4 text-sm leading-8 text-muted sm:text-base">
                    {reason.body}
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
