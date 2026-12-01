import type { ReactNode } from "react";
import FloatingCta from "@/components/FloatingCta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getDictionary } from "@/lib/i18n";

/**
 * 문의 게시판 페이지의 바깥 틀.
 *
 * 머리말·바닥글·플로팅 버튼을 홈과 똑같이 두어 게시판에 들어온 손님도
 * 바로 전화·카카오톡으로 갈 수 있게 합니다. 게시판은 한국어 전용이라
 * 사전도 한국어로 고정합니다.
 *
 * 홈의 SmoothScroll·이벤트 모달은 넣지 않습니다. 게시판은 글을 읽으러
 * 오는 자리라 앵커 이동이 없고, 모달이 또 뜨면 성가십니다.
 */
export default function QnaShell({ children }: { children: ReactNode }) {
  const d = getDictionary("ko");

  return (
    <>
      <Header d={d} />
      <main id="main" className="bg-ink pt-(--header-h)">
        {children}
      </main>
      <Footer d={d} />
      <FloatingCta d={d} />
    </>
  );
}
