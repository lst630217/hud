import Link from "next/link";
import { KakaoIcon, PhoneIcon } from "@/components/icons";
import QnaShell from "@/components/QnaShell";
import Section from "@/components/Section";
import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

/**
 * 없는 주소에서 보여줄 화면.
 *
 * 없으면 Next 의 기본 화면("This page could not be found.")이 나갑니다.
 * 영어 한 줄에 헤더도 푸터도 전화번호도 없어서, 거기 떨어진 손님은
 * 돌아갈 길도 연락할 길도 없습니다.
 *
 * 여기로 떨어지는 길이 생각보다 많습니다. 게시판 주소가 질문 문구로
 * 슬러그를 만들기 때문에(qnaPath), 질문을 고치면 옛 링크가 전부 이리
 * 옵니다. 검색 결과에 남은 주소도 마찬가지입니다.
 *
 * 그래서 홈과 같은 머리말·바닥글을 두르고 전화·카카오톡 버튼을
 * 같이 둡니다. 길을 잃은 자리야말로 연락처가 필요한 자리입니다.
 */
export const metadata = {
  title: "페이지를 찾을 수 없습니다",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  const d = getDictionary("ko");

  return (
    <QnaShell>
      <Section id="not-found">
        <p className="text-xs tracking-[0.3em] text-gold uppercase">404</p>
        <h1 className="mt-5 font-serif text-[clamp(1.75rem,6vw,2.75rem)] leading-tight font-semibold text-cream">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-muted">
          주소가 바뀌었거나 글이 지워졌을 수 있습니다. 찾으시는 내용이
          있으시면 전화나 카카오톡으로 편하게 말씀해 주세요.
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
      </Section>
    </QnaShell>
  );
}
