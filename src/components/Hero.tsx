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
        alt={`${d.brand.seoName} ${d.about.title}`}
        width={images.hero.width}
        height={images.hero.height}
        priority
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
       * 아래쪽은 그대로 두고 가운데와 위를 옅게 했습니다. 사진의 금빛을
       * 올려도 이 겹이 진하면 다 가라앉습니다. 제목 자리의 대비는
       * 사진 쪽에서 왼쪽을 한 겹 더 눌러 지키고 있습니다.
       */}
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,7,10,0.93)_0%,rgba(7,7,10,0.54)_45%,rgba(7,7,10,0.32)_100%)]" />
      <div
        className="absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
        aria-hidden
      />

      <div className="container-page relative z-10 pt-24 pb-20 sm:pt-32 sm:pb-28 [@media(max-height:560px)]:pt-20 [@media(max-height:560px)]:pb-14">
        <p className="animate-rise text-[11px] tracking-[0.35em] text-gold uppercase sm:text-xs sm:tracking-[0.4em]">
          {d.brand.latin}
        </p>

        {/* H1 안에 상호(검색 키워드)와 슬로건을 함께 둡니다. */}
        <h1
          className="animate-rise mt-5 sm:mt-7"
          style={{ animationDelay: "120ms" }}
        >
          <span className="block text-sm font-medium tracking-[0.18em] text-gold sm:text-base">
            {d.brand.seoName}
          </span>
          <span className="mt-4 block font-serif text-[clamp(2.25rem,9vw,5rem)] leading-[1.18] font-bold whitespace-pre-line text-cream [@media(max-height:560px)]:mt-2 [@media(max-height:560px)]:text-[clamp(1.75rem,5.5vw,2.75rem)]">
            {t.tagline}
          </span>
        </h1>

        <p
          className="animate-rise mt-6 max-w-md text-base leading-8 xl:max-w-lg text-cream/80 sm:mt-7 sm:text-lg sm:leading-9"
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
            <svg
              className="size-6 shrink-0 sm:size-7"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d="M6.6 2h3.2l1.6 4-2 1.4a12 12 0 0 0 5.2 5.2l1.4-2 4 1.6v3.2a2 2 0 0 1-2.2 2A17.8 17.8 0 0 1 4.6 4.2 2 2 0 0 1 6.6 2Z" />
            </svg>
            {site.phone}
          </a>
          <a
            href={site.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 rounded-full bg-[#fee500] px-8 py-4 text-base font-bold whitespace-nowrap text-[#191600] transition-opacity hover:opacity-90 sm:text-lg"
          >
            <svg
              className="size-5 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d="M12 3C6.9 3 2.8 6.2 2.8 10.2c0 2.6 1.7 4.8 4.3 6.1l-1 3.6c-.1.3.2.6.5.4l4.3-2.8c.4 0 .7.1 1.1.1 5.1 0 9.2-3.2 9.2-7.4S17.1 3 12 3Z" />
            </svg>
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
            <svg
              className="size-5 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 1-1Z" />
            </svg>
            {d.contact.smsCta}
          </a>
        </div>

        <dl
          className="animate-rise mt-10 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-cream/15 pt-7 sm:mt-14 sm:grid-cols-3 sm:gap-y-6 sm:pt-8 [@media(max-height:560px)]:mt-7 [@media(max-height:560px)]:pt-5"
          style={{ animationDelay: "480ms" }}
        >
          <div>
            <dt className="text-xs tracking-[0.2em] text-gold/80 uppercase">
              {t.stats.hours}
            </dt>
            <dd className="mt-2 text-sm text-cream sm:text-base">
              {site.hours}
            </dd>
          </div>
          <div>
            <dt className="text-xs tracking-[0.2em] text-gold/80 uppercase">
              {t.stats.pickup}
            </dt>
            <dd className="mt-2 text-sm text-cream sm:text-base">
              {t.stats.pickupValue}
            </dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="text-xs tracking-[0.2em] text-gold/80 uppercase">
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
