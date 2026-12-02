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
          {/* 사진이 보이는 폭에서만 글을 비켜 둡니다. */}
          {figure ? (
            /**
             * 번호 뒤에 깔리는 인물.
             *
             * 글자 위에 올리지 않는 것이 먼저입니다. 처음에는 번호 뒤
             * 왼쪽에 두었는데 제목이 얼굴을 가로질렀습니다. 글이 왼쪽에서
             * 시작하므로 비어 있는 오른쪽 위로 옮깁니다.
             *
             * 투명도는 0.55 입니다. 0.17 로 깔았더니 어두운 실루엣만 남아
             * 어떤 사진인지 알아볼 수 없었습니다 — 그러면 넣는 의미가
             * 없습니다. 글자와 겹치지 않는 자리이므로 이만큼 올려도
             * 읽는 데 지장이 없습니다.
             *
             * 가장자리만 부드럽게 지워(mask) 네모난 사진 덩어리로 보이지
             * 않게 하고, 가운데는 그대로 둡니다.
             *
             * 큰 화면에서만 보여줍니다. 좁은 화면에서는 글이 칸 전체 폭을
             * 쓰기 때문에 사진을 넣을 빈 자리가 없고, 억지로 넣으면 글과
             * 맞물립니다. 글 쪽에는 사진 폭만큼 오른쪽 여백을 줍니다.
             */
            <div
              className="pointer-events-none absolute -top-8 right-0 z-0 hidden h-56 w-44 overflow-hidden rounded-2xl opacity-55 lg:block"
              style={{
                maskImage:
                  "radial-gradient(130% 110% at 50% 35%, #000 55%, rgba(0,0,0,0.5) 80%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(130% 110% at 50% 35%, #000 55%, rgba(0,0,0,0.5) 80%, transparent 100%)",
              }}
              aria-hidden
            >
              <Image
                src={figure.src}
                alt=""
                width={figure.width}
                height={figure.height}
                sizes="12rem"
                className="h-full w-full object-cover object-[center_28%]"
              />
            </div>
          ) : null}

          <p className="relative z-10 font-serif text-4xl leading-none text-gold/70 sm:text-5xl lg:pr-48">
            {label}
          </p>
          <h3 className="relative z-10 mt-5 font-serif text-[clamp(1.375rem,4vw,2rem)] leading-tight font-semibold text-cream lg:pr-48">
            {title}
          </h3>
          <div className="gold-rule relative z-10 mt-5 h-px w-16" aria-hidden />
          <p className="relative z-10 mt-5 text-sm leading-8 text-muted sm:text-base lg:pr-48">
            {body}
          </p>
        </div>
      </div>
    </Reveal>
  );
}
