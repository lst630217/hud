import { KakaoIcon, PhoneIcon } from "@/components/icons";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * 우측 하단에 항상 떠 있는 연락 버튼 (전화 / 카카오톡).
 *
 * 크기와 위치를 globals.css 의 @theme 토큰으로 그립니다. 본문이
 * 비켜야 하는 거리(--cta-clear-*)가 그 값에서 calc 로 유도되므로,
 * 여기 숫자를 직접 적으면 둘이 어긋납니다. 버튼을 바꾸려면 토큰을
 * 고치세요.
 *
 * 모든 화면 크기에서 따라다닙니다. 기본은 원형 아이콘이고, 마우스를 올리면
 * 안내 문구가 옆으로 펼쳐집니다. 터치 기기에는 hover 가 없으므로 아이콘만
 * 유지되어 화면을 가리지 않습니다.
 */
export default function FloatingCta({ d }: { d: Dictionary }) {
  const base ="group pointer-events-auto flex items-center rounded-full p-(--cta-pad-sm) shadow-[0_16px_40px_-10px_rgba(0,0,0,0.85)] transition-all duration-300 sm:p-(--cta-pad-md) lg:hover:gap-3 lg:hover:pr-7";
  const labelClass ="max-w-0 overflow-hidden text-base font-bold whitespace-nowrap opacity-0 transition-all duration-300 lg:group-hover:max-w-[10rem] lg:group-hover:opacity-100";

  return (
    <div
      data-cta="floating"
      className="pb-safe pointer-events-none fixed right-(--cta-right-sm) bottom-4 z-40 flex flex-col items-end gap-3.5 sm:right-(--cta-right-md) sm:bottom-6"
    >
      <a
        href={site.phoneHref}
        aria-label={`${d.floating.call} ${site.phone}`}
        className={`${base} bg-gold text-ink hover:bg-gold-soft`}
      >
        <PhoneIcon className="size-(--cta-icon-sm) shrink-0 sm:size-(--cta-icon-md)" />
        <span className={labelClass}>{d.floating.call}</span>
      </a>

      <a
        href={site.kakaoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={d.floating.kakao}
        className={`${base} bg-[#fee500] text-[#191600] hover:opacity-90`}
      >
        <KakaoIcon className="size-(--cta-icon-sm) shrink-0 sm:size-(--cta-icon-md)" />
        <span className={labelClass}>{d.floating.kakao}</span>
      </a>
    </div>
  );
}
