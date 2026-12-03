import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * 우측 하단에 항상 떠 있는 연락 버튼 (전화 / 카카오톡).
 *
 * 모든 화면 크기에서 따라다닙니다. 기본은 원형 아이콘이고, 마우스를 올리면
 * 안내 문구가 옆으로 펼쳐집니다. 터치 기기에는 hover 가 없으므로 아이콘만
 * 유지되어 화면을 가리지 않습니다.
 */
export default function FloatingCta({ d }: { d: Dictionary }) {
  const base ="group pointer-events-auto flex items-center rounded-full p-4 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.85)] transition-all duration-300 sm:p-5 lg:hover:gap-3 lg:hover:pr-7";
  const labelClass ="max-w-0 overflow-hidden text-base font-bold whitespace-nowrap opacity-0 transition-all duration-300 lg:group-hover:max-w-[10rem] lg:group-hover:opacity-100";

  return (
    <div
      data-cta="floating"
      className="pb-safe pointer-events-none fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3.5 sm:right-6 sm:bottom-6"
    >
      <a
        href={site.phoneHref}
        aria-label={`${d.floating.call} ${site.phone}`}
        className={`${base} bg-gold text-ink hover:bg-gold-soft`}
      >
        <svg
          className="size-8 shrink-0 sm:size-9"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
        >
          <path d="M6.6 2h3.2l1.6 4-2 1.4a12 12 0 0 0 5.2 5.2l1.4-2 4 1.6v3.2a2 2 0 0 1-2.2 2A17.8 17.8 0 0 1 4.6 4.2 2 2 0 0 1 6.6 2Z" />
        </svg>
        <span className={labelClass}>{d.floating.call}</span>
      </a>

      <a
        href={site.kakaoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={d.floating.kakao}
        className={`${base} bg-[#fee500] text-[#191600] hover:opacity-90`}
      >
        <svg
          className="size-8 shrink-0 sm:size-9"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
        >
          <path d="M12 3C6.9 3 2.8 6.2 2.8 10.2c0 2.6 1.7 4.8 4.3 6.1l-1 3.6c-.1.3.2.6.5.4l4.3-2.8c.4 0 .7.1 1.1.1 5.1 0 9.2-3.2 9.2-7.4S17.1 3 12 3Z" />
        </svg>
        <span className={labelClass}>{d.floating.kakao}</span>
      </a>
    </div>
  );
}
