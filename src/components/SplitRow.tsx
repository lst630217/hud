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
  /** 번호 뒤에 흐리게 깔 인물 사진. 없으면 깔지 않습니다. */
  figure?: ImageSlot;
};

/**
 * 사진과 글을 좌우로 나눈 한 줄.
 *
 * 작은 카드 세 개를 나란히 놓는 대신, 한 줄에 하나씩 크게 보여주고
 * 방향을 번갈아 둡니다. 업장 사진이 화면의 24% 에서 절반 이상으로
 * 커지고, 같은 모양이 반복되지 않습니다.
 *
 * 좁은 화면에서는 사진 아래에 글이 오는 한 줄짜리로 접힙니다.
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

  return (
    <Reveal>
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
        {/* 원본 3:2 그대로 두면 한 줄이 500px 를 넘깁니다. 가로로 조금 더
            넓게 잘라 인상은 유지하면서 세로를 줄입니다. */}
        <div
          className={`relative aspect-[16/10] overflow-hidden rounded-3xl lg:col-span-7 ${
            imageRight ? "lg:order-2" : ""
          }`}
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

        <div
          className={`relative lg:col-span-5 ${imageRight ? "lg:order-1" : ""}`}
        >
          {figure ? (
            /**
             * 번호 뒤에 깔리는 인물.
             *
             * 글을 해치지 않는 것이 먼저입니다. 투명도를 많이 낮추고
             * 가장자리를 원형으로 지워서(mask) 네모난 사진 덩어리가
             * 보이지 않게 합니다. 사진은 이미 머리와 상체만 남도록 잘라
             * 두었으므로 세로 초점은 위쪽(30%)에 둡니다.
             */
            <div
              className="pointer-events-none absolute -top-10 -left-6 z-0 h-56 w-44 overflow-hidden opacity-[0.17] sm:-top-14 sm:h-72 sm:w-56"
              style={{
                maskImage:
                  "radial-gradient(closest-side, #000 35%, rgba(0,0,0,0.35) 65%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(closest-side, #000 35%, rgba(0,0,0,0.35) 65%, transparent 100%)",
              }}
              aria-hidden
            >
              <Image
                src={figure.src}
                alt=""
                width={figure.width}
                height={figure.height}
                sizes="14rem"
                className="h-full w-full object-cover object-[center_30%] grayscale-[0.25]"
              />
            </div>
          ) : null}

          <p className="relative z-10 font-serif text-4xl leading-none text-gold/70 sm:text-5xl">
            {label}
          </p>
          <h3 className="relative z-10 mt-5 font-serif text-[clamp(1.375rem,4vw,2rem)] leading-tight font-semibold text-cream">
            {title}
          </h3>
          <div className="gold-rule relative z-10 mt-5 h-px w-16" aria-hidden />
          <p className="relative z-10 mt-5 text-sm leading-8 text-muted sm:text-base">
            {body}
          </p>
        </div>
      </div>
    </Reveal>
  );
}
