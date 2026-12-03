import Image from "next/image";
import Reveal from "@/components/Reveal";
import type { ImageSlot } from "@/lib/images";

type SplitRowProps = {
  image: ImageSlot;
  alt: string;
  /** 짝수는 사진이 왼쪽, 홀수는 오른쪽 — 좌우로 번갈아 읽힙니다. */
  index: number;
  label: string;
  title: string;
  body: string;
  /** 세로로 긴 인물 사진. 좁은 화면에서는 이 카드의 사진이 됩니다. */
  figure?: ImageSlot;
};

/**
 * 사진과 글을 좌우로 나눈 한 줄.
 *
 * 작은 카드 세 개를 나란히 놓는 대신, 한 줄에 하나씩 크게 보여주고
 * 방향을 번갈아 둡니다. 업장 사진이 화면의 24% 에서 절반 이상으로
 * 커지고, 같은 모양이 반복되지 않습니다.
 *
 * 화면 폭에 따라 사진이 **두 가지로** 쓰입니다.
 *
 * - 1024px 미만: 인물 사진이 글 옆에 서고, 넓은 룸 사진은 내립니다.
 *   룸 사진을 위에 얹고 그 아래 글, 그 옆에 인물까지 넣으면 카드
 *   하나가 세로로 너무 길어집니다. 좁은 화면에서는 한 카드에 사진
 *   하나만 둡니다.
 * - 1024px 이상: 넓은 룸 사진이 주인공이고, 인물은 글 칸 오른쪽
 *   빈자리에 흐리게 깔립니다. 폭은 128px 로 한 가지입니다.
 */
export default function SplitRow({
  image,
  alt,
  index,
  label,
  title,
  body,
  figure,
}: SplitRowProps) {
  const imageRight = index % 2 === 1;

  /**
   * 좁은 화면에서 인물 사진을 오른쪽에 둘지.
   *
   * 01·03 은 오른쪽, 02 는 왼쪽입니다. 위 `imageRight`(넓은 룸 사진)와
   * **반대 차례**인데 일부러 그렇습니다. 좁은 화면에서는 룸 사진을
   * 내리므로 두 값이 한 화면에 같이 나오지 않습니다.
   */
  const figureRight = index % 2 === 0;

  return (
    <Reveal>
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-14">
        {/* 원본 3:2 그대로 두면 한 줄이 500px 를 넘깁니다. 가로로 조금 더
            넓게 잘라 인상은 유지하면서 세로를 줄입니다.

            인물 사진이 있는 카드는 좁은 화면에서 이 사진을 내립니다.
            없으면 그대로 둡니다 — 내렸다가는 사진 없는 카드가 됩니다. */}
        <div
          className={`relative aspect-[16/10] overflow-hidden rounded-3xl lg:col-span-7 ${
            figure ? "hidden lg:block" : ""
          } ${imageRight ? "lg:order-2" : ""}`}
        >
          <Image
            src={image.src}
            alt={alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* 아래쪽만 살짝 눌러 사진이 배경으로 가라앉게 합니다. */}
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(7,7,10,0.45),transparent_45%)]"
            aria-hidden
          />
        </div>

        {/* 큰 화면에서는 옆 사진과 같은 높이로 늘리고 글은 가운데에 둡니다.
            인물 사진이 그 높이를 그대로 받습니다. */}
        <div
          className={`relative lg:flex lg:flex-col lg:justify-center lg:col-span-5 ${
            imageRight ? "lg:order-1" : ""
          }`}
        >
          {/* 사진이 보이는 폭에서만 글을 비켜 둡니다. */}
          {figure ? (
            /**
             * 1024px 이상에서 번호 뒤에 깔리는 인물.
             *
             * 글자 위에 올리지 않는 것이 먼저입니다. 처음에는 번호 뒤
             * 왼쪽에 두었는데 제목이 얼굴을 가로질렀습니다. 글이 왼쪽에서
             * 시작하므로 비어 있는 오른쪽 위로 옮깁니다.
             *
             * 옆 사진과 같은 높이로 세웁니다. 세로로 긴 상자라 사진도
             * 1:2 비율로 잘라 두었습니다. 비율이 어긋나면 object-cover 가
             * 양옆을 버려서 쓰는 화소가 절반으로 줄고 흐릿해집니다.
             *
             * 투명도는 0.55. 0.17 로 깔았더니 어두운 실루엣만 남아 어떤
             * 사진인지 알아볼 수 없었습니다. 여기서는 룸 사진이 주인공이라
             * 인물을 배경으로 눌러 둡니다. 좁은 화면 쪽은 사진이 이 카드의
             * 주인공이므로 아래에서 투명도 없이 그대로 보여줍니다.
             *
             * 위아래 끝만 서서히 지워(mask) 잘린 네모로 보이지 않게 합니다.
             *
             * sizes 를 표시 폭(12rem)보다 크게 적습니다. 그대로 두면
             * 브라우저가 192px 짜리를 받아 와 2배 화면에서 흐려집니다.
             *
             * 폭은 128px 입니다. 처음에는 192px 였고 1024~1279px 에서는
             * 아예 껐었습니다 — 글 칸이 좁아 일본어가 칸 밖으로 밀려
             * 나갔기 때문입니다. 그래서 그 구간만 144px 로 줄였는데,
             * 그래도 본문 실폭이 214~226px(약 11~13자/줄)이었습니다.
             * 한글 본문으로는 너무 좁습니다. 사진을 128px 로 한 번 더
             * 줄이고 글 쪽 여백도 144px 로 맞춰 글을 넓혔습니다.
             *
             * **여백을 사진 폭보다 좁히지 마세요.** 글이 사진 위로 올라탑니다.
             * 바꿀 때는 ko·ja·zh 를 1024·1100·1180·1279px 에서 다시 재세요
             * (`.staging/tablet-check.mjs`). 중국어보다 일본어가 먼저 넘칩니다.
             */
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden overflow-hidden rounded-2xl opacity-55 lg:block lg:w-32"
              style={{
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%)",
              }}
              aria-hidden
            >
              <Image
                src={figure.src}
                alt=""
                width={figure.width}
                height={figure.height}
                sizes="(min-width: 1024px) 24rem, 1px"
                className="h-full w-full object-cover object-[center_22%]"
              />
            </div>
          ) : null}

          {/* 좁은 화면에서만 글과 인물 사진을 좌우로 나눕니다.
              사진 쪽을 카드마다 번갈아 두어 같은 모양이 세 번
              반복되지 않게 합니다. 글은 어느 쪽이든 왼쪽에서 시작합니다.
              1024px 부터는 이 상자가 사라지고 글만 세로로 흐릅니다. */}
          <div
            className={`flex items-start gap-5 lg:block ${
              figureRight ? "" : "flex-row-reverse"
            }`}
          >
            <div className="min-w-0 flex-1">
              <p className="relative z-10 font-serif text-4xl leading-none text-gold/70 sm:text-5xl lg:pr-36">
                {label}
              </p>
              <h3 className="relative z-10 mt-5 font-serif text-[clamp(1.375rem,4vw,2rem)] leading-tight font-semibold text-cream lg:pr-36">
                {title}
              </h3>
              <div
                className="gold-rule relative z-10 mt-5 h-px w-16"
                aria-hidden
              />
              <p className="relative z-10 mt-5 text-sm leading-8 text-muted sm:text-base lg:pr-36">
                {body}
              </p>
            </div>

            {/**
             * 좁은 화면에서 이 카드의 사진.
             *
             * 위 1024px 이상 판과 달리 투명도를 걸지 않습니다. 룸 사진을
             * 내린 자리를 대신하는 주인공이라, 흐리게 깔면 카드에
             * 볼 것이 없어집니다.
             *
             * 원본이 1:2 라 상자도 1:2 로 잡습니다. object-cover 가
             * 버리는 화소가 없습니다.
             *
             * sizes 의 1px 은 1024px 이상에서 이 상자가 display:none
             * 이기 때문입니다. 그래도 브라우저가 사진을 받아 가므로,
             * 안 보이는 쪽에는 가장 작은 판을 받게 합니다.
             */}
            {figure ? (
              <div className="relative aspect-[1/2] w-[40%] max-w-48 shrink-0 overflow-hidden rounded-2xl lg:hidden">
                <Image
                  src={figure.src}
                  alt={alt}
                  width={figure.width}
                  height={figure.height}
                  sizes="(min-width: 1024px) 1px, 40vw"
                  className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
