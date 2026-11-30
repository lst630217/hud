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

        <h1
          /* 320px ~ 1920px 사이에서 글자 크기가 매끄럽게 변합니다. */
          className="animate-fade-up mt-5 font-serif text-[clamp(1.75rem,7.5vw,3.75rem)] leading-[1.25] font-bold text-cream sm:mt-6 [@media(max-height:560px)]:text-[clamp(1.5rem,4.5vw,2.25rem)]"
          style={{ animationDelay: "120ms" }}
        >
          {site.tagline}
        </h1>

        <p
          className="animate-fade-up mt-5 max-w-xl text-sm leading-7 text-cream/75 sm:mt-6 sm:text-base"
          style={{ animationDelay: "240ms" }}
        >
          {site.subTagline}
        </p>

        <div
          className="animate-fade-up mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center"
          style={{ animationDelay: "360ms" }}
        >
          <a
            href={site.phoneHref}
            className="rounded-full bg-gold px-7 py-3.5 text-center text-sm font-bold text-ink transition-colors hover:bg-gold-soft"
          >
            {site.phone} 예약문의
          </a>
          <a
            href="#menu"
            className="rounded-full border border-cream/25 px-7 py-3.5 text-center text-sm font-semibold text-cream backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
          >
            주류안내 보기
          </a>
        </div>

        <dl
          className="animate-fade-up mt-10 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-cream/15 pt-7 sm:mt-16 sm:grid-cols-3 sm:gap-y-6 sm:pt-8 [@media(max-height:560px)]:mt-7 [@media(max-height:560px)]:pt-5"
          style={{ animationDelay: "480ms" }}
        >
          <div>
            <dt className="text-[11px] tracking-[0.2em] text-gold/80 uppercase">
              영업시간
            </dt>
            <dd className="mt-2 text-sm text-cream">{site.hours}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.2em] text-gold/80 uppercase">
              픽업
            </dt>
            <dd className="mt-2 text-sm text-cream">부산 전 지역 무료</dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="text-[11px] tracking-[0.2em] text-gold/80 uppercase">
              위치
            </dt>
            <dd className="mt-2 text-sm text-cream">{site.addressShort}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
