import { KakaoIcon, PhoneIcon, SmsIcon } from "@/components/icons";
import Image from "next/image";
import { images } from "@/lib/images";
import type { Dictionary } from "@/lib/i18n";
import { smsHref } from "@/lib/sms";
import { site } from "@/lib/site";

export default function Hero({ d }: { d: Dictionary }) {
  const t = d.hero;

  return (
    <section
      id="top"
      /**
       * dvh 대신 svh — 모바일에서 주소창이 접히고 펴질 때 높이가 변해
       * 스크롤이 튀는 현상을 막습니다. 내용이 길면 자연스럽게 늘어납니다.
       */
      className="relative flex min-h-svh items-center overflow-hidden"
    >
      <Image
        src={images.hero.src}
        alt={images.hero.alt}
        width={images.hero.width}
        height={images.hero.height}
        priority
        /**
         * LCP 요소입니다. 화면을 꽉 채우는 첫 사진이라 여기가 늦으면
         * 점수가 그대로 늦어집니다. preload 로 줄은 서지만 크롬은
         * as="image" preload 를 **낮은 우선순위**로 시작합니다 — 반면
         * 폰트 preload(263KB)는 높은 우선순위라 앞질러 갑니다.
         * 이 한 줄이 순서를 바로잡습니다.
         */
        fetchPriority="high"
        sizes="100vw"
        /**
         * 기본값 75 로 내보내면 대리석과 금속망의 결이 뭉개집니다.
         * 첫 화면 사진이라 조금 더 주고, 대신 원본을 3200px 로 키워
         * 큰 화면에서 늘려 쓰지 않게 했습니다.
         */
        quality={82}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/**
       * 사진을 눌러 글자를 띄우는 겹.
       *
       * 복도 사진일 때는 가운데 0.54 / 위 0.32 로 옅게 두었습니다.
       * 로비 사진으로 바꾸면서 천장 샹들리에가 화면 위쪽을 밝게 채워,
       * 그 위에 올라간 본문 명암비가 3.45:1 까지 떨어졌습니다(기준 4.5).
       * 인물과는 무관합니다 — 인물을 숨기고 재도 같은 값이었습니다.
       * 0.72 / 0.58 로 올려 글을 지킵니다.
       */}
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,7,10,0.93)_0%,rgba(7,7,10,0.72)_45%,rgba(7,7,10,0.58)_100%)]" />
      <div
        className="absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
        aria-hidden
      />

      {/**
       * 글 오른쪽에 서는 인물.
       *
       * 배경이 투명한 누끼입니다. 바닥에 맞춰 세우므로 화면 높이가
       * 달라져도 발이 잘리거나 떠 보이지 않습니다.
       *
       * 화면 폭에 따라 역할이 다릅니다.
       *
       * 1024px 이상: 글 **옆에** 섭니다. 글 칸에 인물 폭만큼 오른쪽
       * 여백이 있어 서로 닿지 않고, 그래서 밝게 둡니다.
       *
       * 1024px 미만: 글 **뒤로** 들어갑니다. 좁은 화면에서 옆에 세우면
       * 글 칸이 그만큼 좁아져 제목이 세 줄로 깨지고 본문이 가늘게
       * 흐릅니다. 대신 아래 가림막으로 눌러 글자가 읽히게 합니다.
       *
       * 크기는 **화면 높이(svh)** 로 정합니다. 가로폭(vw)이나 이 구역의
       * 높이(%) 로 잡으면 창을 좁힐 때 인물이 같이 작아집니다. 좁은
       * 화면에서 바라는 것은 "작아지는 것" 이 아니라 "글 뒤로 들어가는
       * 것" 이므로, 가로폭이 바뀌어도 크기가 그대로여야 합니다.
       *
       * 화면 폭에 따라 단계를 나누지도 않습니다. 단계를 두면 창을
       * 좁힐 때 그 지점마다 인물이 뚝 작아져서, 결국 "줄어든다" 는
       * 같은 불만이 남습니다. 어느 폭에서든 같은 크기입니다.
       *
       * max-h-full 은 안전장치입니다. 아주 낮은 창에서 발이 잘리지
       * 않게 막습니다.
       */}
      <div
        className="animate-hero-figure pointer-events-none absolute inset-y-0 right-0 z-[5] flex items-end justify-end"
        aria-hidden
      >
        <div className="relative h-[72svh] max-h-full">
          <Image
            src={images.heroFigure.src}
            alt=""
          width={images.heroFigure.width}
          height={images.heroFigure.height}
          /**
           * priority 를 주지 않습니다. 다만 **전제를 바로잡아 둡니다.**
           *
           * 한때 "LCP 로 잡히는 것은 배경" 이라고 적어 두었는데 틀렸습니다.
           * 재어 보니 LCP 요소가 폭마다 다릅니다 — 데스크톱은 배경
           * (6620ms, 면적 1,282,500)이지만 **모바일은 이 인물 사진**
           * (2068ms, 92,387)입니다. 모바일에서 배경은 LCP 후보 목록에
           * 아예 없습니다. 어두운 겹 때문에 크롬이 저엔트로피 이미지로
           * 거르는 것으로 보입니다.
           *
           * 그래도 eager 로 두는 이유는 모바일 LCP 2068ms 가 이미
           * Good(2.5s 이하)이기 때문입니다. 올릴 여지는 있지만
           * 데스크톱에서 배경과 경합하므로, 바꾸려면 같은 A/B 를
           * 다시 돌려 확인하세요.
           */
            loading="eager"
            sizes="(min-width: 1024px) 18rem, 14rem"
            /**
             * 좁은 화면에서는 **이미지 자체를** 어둡게 합니다.
             *
             * 처음에는 인물 상자 위에 어두운 겹을 덮었는데, 상자가
             * 사진보다 넓어서 **화면 가운데에 직사각형 테두리가 그대로
             * 드러났습니다.** 투명한 자리까지 같이 칠하기 때문입니다.
             * brightness 는 화소에만 걸리므로 그런 자국이 남지 않습니다.
             *
             * 0.3 은 재서 정했습니다. 글이 드레스 위로 올라오면 명암비가
             * 1.3:1 까지 떨어지는데, 이 값이면 플로팅 버튼에 가리는 한
             * 줄을 빼고 모두 기준(4.5:1, 큰 글자 3:1)을 넘깁니다.
             *
             * 1024px 부터는 되돌립니다. 그 위에서는 글 칸에 오른쪽 여백이
             * 있어 인물과 닿지 않으므로 누를 이유가 없습니다.
             */
            className="h-full w-auto object-contain object-bottom brightness-[0.3] lg:brightness-100"
          />
        </div>
      </div>

      {/**
       * 오른쪽 여백은 globals.css 의 @theme 토큰을 그대로 참조합니다.
       * 숫자를 여기 다시 적지 않습니다 — 전에 그렇게 했다가 유틸리티만
       * 고치고 이쪽을 놓쳐 여유가 -4px 로 남은 적이 있습니다.
       *
       * pr-cta 유틸리티를 그대로 쓰지 않는 이유는 1024px 부터 인물 사진
       * 자리(21rem)가 따로 필요해서입니다. 유틸리티를 쓰면 그 안의
       * 1376px 규칙이 lg:pr-[21rem] 과 겹쳐 어느 쪽이 이길지 레이어
       * 순서에 달리게 됩니다. 토큰만 빌려 쓰고 배치는 여기서 합니다.
       */}
      <div className="container-page relative z-10 pr-(--cta-clear-sm) pt-24 pb-20 sm:pr-(--cta-clear-md) sm:pt-32 sm:pb-28 lg:pr-[21rem] [@media(max-height:560px)]:pt-20 [@media(max-height:560px)]:pb-14">
        <p className="animate-rise text-[11px] tracking-[0.35em] text-gold-soft uppercase sm:text-xs sm:tracking-[0.4em]">
          {d.brand.latin}
        </p>

        {/* H1 안에 상호(검색 키워드)와 슬로건을 함께 둡니다. */}
        <h1
          className="animate-rise mt-5 sm:mt-7"
          style={{ animationDelay: "120ms" }}
        >
          {/**
            * 금색을 한 단계 밝은 쪽(gold-soft)으로 씁니다.
            *
            * 첫 화면에서 "여기가 어디인지" 를 알려주는 유일한 줄인데,
            * 18px non-bold 라 WCAG 기준이 4.5:1 입니다. 로비 사진의
            * 밝은 천장 위에서 #c9a35c 는 좁은 화면에서 2.9:1 까지
            * 떨어집니다. 오버레이를 0.32 에서 0.58 로 올려도 모자랐습니다.
            * #e3c893 은 같은 배경에서 대비가 1.4배입니다.
            */}
          <span className="block text-sm font-medium tracking-[0.18em] text-gold-soft sm:text-base">
            {d.brand.seoName}
          </span>
          <span className="mt-4 block font-serif text-[clamp(2.25rem,9vw,5rem)] leading-[1.18] font-bold whitespace-pre-line text-cream [@media(max-height:560px)]:mt-2 [@media(max-height:560px)]:text-[clamp(1.75rem,5.5vw,2.75rem)]">
            {t.tagline}
          </span>
        </h1>

        <p
          className="animate-rise mt-6 max-w-md text-base leading-8 text-cream/80 sm:mt-7 sm:text-lg sm:leading-9 xl:max-w-lg"
          style={{ animationDelay: "240ms" }}
        >
          {t.subTagline}
        </p>

        <div
          data-cta="hero"
          className="animate-rise mt-9 flex flex-col gap-3 sm:mt-11 sm:flex-row sm:flex-wrap sm:items-center"
          style={{ animationDelay: "360ms" }}
        >
          <a
            href={site.phoneHref}
            aria-label={`${t.ctaCall} ${site.phone}`}
            className="flex items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-lg font-bold whitespace-nowrap text-ink transition-colors hover:bg-gold-soft sm:text-xl"
          >
            <PhoneIcon className="size-6 shrink-0 sm:size-7" />
            {site.phone}
          </a>
          <a
            href={site.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 rounded-full bg-[#fee500] px-8 py-4 text-base font-bold whitespace-nowrap text-[#191600] transition-opacity hover:opacity-90 sm:text-lg"
          >
            <KakaoIcon className="size-5 shrink-0" />
            {t.ctaKakao}
          </a>
          {/**
           * 문자 문의. 손님 기기의 문자 앱이 양식이 채워진 채로 열립니다.
           * 데스크탑에는 문자 앱이 없어 눌러도 반응이 없으므로 좁은
           * 화면에서만 보여줍니다.
           */}
          <a
            href={smsHref(d.contact.smsBody)}
            className="flex items-center justify-center gap-2.5 rounded-full border border-cream/30 px-8 py-4 text-base font-bold whitespace-nowrap text-cream transition-colors hover:border-gold hover:text-gold sm:text-lg lg:hidden"
          >
            <SmsIcon className="size-5 shrink-0" />
            {d.contact.smsCta}
          </a>
        </div>

        <dl
          className="animate-rise mt-10 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-cream/15 pt-7 sm:mt-14 sm:grid-cols-3 sm:gap-y-6 sm:pt-8 [@media(max-height:560px)]:mt-7 [@media(max-height:560px)]:pt-5"
          style={{ animationDelay: "480ms" }}
        >
          <div>
            <dt className="text-xs tracking-[0.2em] text-gold-soft uppercase">
              {t.stats.hours}
            </dt>
            <dd className="mt-2 text-sm text-cream sm:text-base">
              {site.hours}
            </dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.2em] text-gold-soft uppercase">
              {t.stats.pickup}
            </dt>
            <dd className="mt-2 text-sm text-cream sm:text-base">
              {t.stats.pickupValue}
            </dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="text-xs tracking-[0.2em] text-gold-soft uppercase">
              {t.stats.reserve}
            </dt>
            <dd className="mt-2 text-sm text-cream sm:text-base">
              {t.stats.reserveValue}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
