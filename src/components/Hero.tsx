import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-dvh items-center overflow-hidden"
    >
      {/* 배경: 야경 느낌의 그라데이션 레이어 (실사 이미지로 교체하려면 next/image를 덮어쓰면 됩니다) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#2a2032_0%,#0b0a10_55%,#07070a_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,7,10,0.95),rgba(7,7,10,0.35))]" />
      <div
        className="absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
        aria-hidden
      />

      <div className="container-page relative pt-28 pb-28 sm:pt-32">
        <p className="animate-fade-up text-xs tracking-[0.4em] text-gold uppercase">
          Haeundae Marine City
        </p>

        <h1
          className="animate-fade-up mt-6 font-serif text-4xl leading-[1.25] font-bold text-cream sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "120ms" }}
        >
          {site.tagline}
        </h1>

        <p
          className="animate-fade-up mt-6 max-w-xl text-sm leading-7 text-cream/70 sm:text-base"
          style={{ animationDelay: "240ms" }}
        >
          {site.subTagline}
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-wrap items-center gap-3"
          style={{ animationDelay: "360ms" }}
        >
          <a
            href={site.phoneHref}
            className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-gold-soft"
          >
            {site.phone} 예약문의
          </a>
          <a
            href="#menu"
            className="rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
          >
            주류안내 보기
          </a>
        </div>

        <dl
          className="animate-fade-up mt-16 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-3"
          style={{ animationDelay: "480ms" }}
        >
          <div>
            <dt className="text-[11px] tracking-[0.2em] text-muted uppercase">
              영업시간
            </dt>
            <dd className="mt-2 text-sm text-cream">{site.hours}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.2em] text-muted uppercase">
              픽업
            </dt>
            <dd className="mt-2 text-sm text-cream">부산 전 지역 무료</dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="text-[11px] tracking-[0.2em] text-muted uppercase">
              위치
            </dt>
            <dd className="mt-2 text-sm text-cream">{site.addressShort}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
