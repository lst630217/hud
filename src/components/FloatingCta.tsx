import { site } from "@/lib/site";

/** 모바일 하단 고정 CTA — 전화 / 카카오톡 전환 동선. */
export default function FloatingCta() {
  return (
    <div className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/95 backdrop-blur lg:hidden">
      <div className="flex">
        <a
          href={site.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 py-4 text-sm font-semibold text-gold"
        >
          <svg
            className="size-4"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden
          >
            <path d="M6.6 2h3.2l1.6 4-2 1.4a12 12 0 0 0 5.2 5.2l1.4-2 4 1.6v3.2a2 2 0 0 1-2.2 2A17.8 17.8 0 0 1 4.6 4.2 2 2 0 0 1 6.6 2Z" />
          </svg>
          전화 상담
        </a>
        <span className="w-px bg-line" aria-hidden />
        <a
          href={site.kakaoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 bg-[#fee500] py-4 text-sm font-bold text-[#191600]"
        >
          <svg
            className="size-4"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden
          >
            <path d="M12 3C6.9 3 2.8 6.2 2.8 10.2c0 2.6 1.7 4.8 4.3 6.1l-1 3.6c-.1.3.2.6.5.4l4.3-2.8c.4 0 .7.1 1.1.1 5.1 0 9.2-3.2 9.2-7.4S17.1 3 12 3Z" />
          </svg>
          카톡 문의
        </a>
      </div>
    </div>
  );
}
