import Link from "next/link";
import { KakaoIcon, PhoneIcon } from "@/components/icons";
import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * 404 화면의 알맹이.
 *
 * 404 를 내보내는 자리가 세 군데(게시판 경로, [locale] 경로, 전역)라
 * 같은 내용을 세 번 적지 않도록 여기 한 곳에 둡니다.
 *
 * **좌우 여백도 여기서 책임집니다.** [locale] 쪽이 이것을 아무 래퍼
 * 없이 내보내는 바람에 제목이 화면 끝에서 끝까지(1440px 에서 1425px)
 * 늘어져 있었습니다. 부르는 쪽마다 틀을 적게 하면 또 빠집니다.
 *
 * `bare` 는 이미 Section 안에 들어가 있을 때 씁니다 — 거기서는
 * 바깥이 이미 폭을 잡아 주므로 두 번 감싸면 여백이 겹칩니다.
 */
export default function NotFoundBody({ bare = false }: { bare?: boolean }) {
  const d = getDictionary("ko");

  const body = (
    <>
      <p className="text-xs tracking-[0.3em] text-gold-soft uppercase">404</p>
      <h1 className="mt-5 font-serif text-[clamp(1.75rem,6vw,2.75rem)] leading-tight font-semibold text-cream">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mt-6 max-w-xl text-base leading-8 text-muted">
        주소가 바뀌었거나 글이 지워졌을 수 있습니다. 찾으시는 내용이 있으시면
        전화나 카카오톡으로 편하게 말씀해 주세요.
      </p>

      <div
        data-cta="not-found"
        className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
      >
        <a
          href={site.phoneHref}
          aria-label={`${d.hero.ctaCall} ${site.phone}`}
          className="flex items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-lg font-bold whitespace-nowrap text-ink transition-colors hover:bg-gold-soft"
        >
          <PhoneIcon className="size-6 shrink-0" />
          {site.phone}
        </a>
        <a
          href={site.kakaoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2.5 rounded-full bg-[#fee500] px-8 py-4 text-base font-bold whitespace-nowrap text-[#191600] transition-opacity hover:opacity-90"
        >
          <KakaoIcon className="size-5 shrink-0" />
          {d.hero.ctaKakao}
        </a>
      </div>

      <div className="mt-10 flex flex-col gap-2.5 border-t border-line pt-8 sm:flex-row">
        <Link
          href="/"
          className="rounded-full border border-line px-6 py-3.5 text-center text-sm font-bold text-cream/85 transition-colors hover:border-gold hover:text-gold"
        >
          첫 화면으로
        </Link>
        <Link
          href="/qna"
          className="rounded-full border border-line px-6 py-3.5 text-center text-sm font-bold text-cream/85 transition-colors hover:border-gold hover:text-gold"
        >
          {d.qna.listCta}
        </Link>
      </div>
    </>
  );

  if (bare) return body;
  return (
    <main className="container-page flex min-h-dvh flex-col justify-center py-20">
      {body}
    </main>
  );
}
