import Image from "next/image";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export default function Hero() {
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
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* 글자 가독성 확보용 오버레이 */}
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,7,10,0.96)_0%,rgba(7,7,10,0.72)_45%,rgba(7,7,10,0.5)_100%)]" />
      <div
        className="absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
        aria-hidden
      />

      <div className="container-page relative pt-24 pb-20 sm:pt-32 sm:pb-28 [@media(max-height:560px)]:pt-20 [@media(max-height:560px)]:pb-14">
        <p className="animate-fade-up text-[11px] tracking-[0.35em] text-gold uppercase sm:text-xs sm:tracking-[0.4em]">
          Haeundae Marine City
        </p>

        {/**
          * H1 안에 상호(검색 키워드)와 슬로건을 함께 둡니다.
          * 검색엔진은 상호를, 방문자는 큰 슬로건을 먼저 읽습니다.
          */}
        <h1 className="animate-fade-up mt-5 sm:mt-7" style={{ animationDelay: "120ms" }}>
          <span className="block text-sm font-medium tracking-[0.18em] text-gold sm:text-base">
            {site.seoName}
          </span>
          <span
            /* 320px ~ 1920px 사이에서 글자 크기가 매끄럽게 커집니다. */
            className="mt-4 block font-serif text-[clamp(2.25rem,9vw,5rem)] leading-[1.18] font-bold whitespace-pre-line text-cream [@media(max-height:560px)]:mt-2 [@media(max-height:560px)]:text-[clamp(1.75rem,5.5vw,2.75rem)]"
          >
            {site.tagline}
          </span>
        </h1>

        <p
          className="animate-fade-up mt-6 max-w-xl text-base leading-8 text-cream/80 sm:mt-7 sm:text-lg sm:leading-9"
          style={{ animationDelay: "240ms" }}
        >
          {site.subTagline}
        </p>

        <div
          className="animate-fade-up mt-9 flex flex-col gap-3 sm:mt-11 sm:flex-row sm:flex-wrap sm:items-center"
          style={{ animationDelay: "360ms" }}
        >
          <a
            href={site.phoneHref}
            className="flex items-center justify-center gap-2.5 rounded-full bg-gold px-8 py-4 text-base font-bold text-ink transition-colors hover:bg-gold-soft sm:text-lg"
          >
            <svg
              className="size-5 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d="M6.6 2h3.2l1.6 4-2 1.4a12 12 0 0 0 5.2 5.2l1.4-2 4 1.6v3.2a2 2 0 0 1-2.2 2A17.8 17.8 0 0 1 4.6 4.2 2 2 0 0 1 6.6 2Z" />
            </svg>
            예약문의 {site.phone}
          </a>
          <a
            href={site.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 rounded-full bg-[#fee500] px-8 py-4 text-base font-bold text-[#191600] transition-opacity hover:opacity-90 sm:text-lg"
          >
            <svg
              className="size-5 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d="M12 3C6.9 3 2.8 6.2 2.8 10.2c0 2.6 1.7 4.8 4.3 6.1l-1 3.6c-.1.3.2.6.5.4l4.3-2.8c.4 0 .7.1 1.1.1 5.1 0 9.2-3.2 9.2-7.4S17.1 3 12 3Z" />
            </svg>
            카톡 상담
          </a>
        </div>

        <dl
          className="animate-fade-up mt-10 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-cream/15 pt-7 sm:mt-14 sm:grid-cols-3 sm:gap-y-6 sm:pt-8 [@media(max-height:560px)]:mt-7 [@media(max-height:560px)]:pt-5"
          style={{ animationDelay: "480ms" }}
        >
          <div>
            <dt className="text-[11px] tracking-[0.2em] text-gold/80 uppercase">
              영업시간
            </dt>
            <dd className="mt-2 text-sm text-cream sm:text-base">
              {site.hours}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.2em] text-gold/80 uppercase">
              픽업
            </dt>
            <dd className="mt-2 text-sm text-cream sm:text-base">
              부산 전 지역 무료
            </dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="text-[11px] tracking-[0.2em] text-gold/80 uppercase">
              위치
            </dt>
            <dd className="mt-2 text-sm text-cream sm:text-base">
              {site.addressShort}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
