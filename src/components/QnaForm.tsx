"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CONVERSIONS } from "@/lib/analytics";
import type { Dictionary } from "@/lib/i18n";

/**
 * 공개 게시판 글쓰기.
 *
 * 전화번호를 받지 않습니다. 여기 적힌 내용은 그대로 공개되고 검색엔진에
 * 색인되므로, 연락처가 필요한 이야기는 전화와 카카오톡으로 가야 합니다.
 * 서버에서도 전화번호 꼴이 섞여 있으면 돌려보냅니다.
 */
/**
 * 문구는 받아 씁니다.
 *
 * 홈 미리보기는 일본어·중국어 페이지에도 나가므로, 어느 사전을 쓸지
 * 부르는 쪽이 정합니다. 여기서 한국어 상수를 직접 끌어 쓰면 일본어
 * 페이지에 "올리기" 가 그대로 찍힙니다.
 */
export default function QnaForm({
  copy: c,
  compact = false,
}: {
  copy: Dictionary["qna"];
  compact?: boolean;
}) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const question = String(data.get("question") ?? "").trim();

    if (question.length < 2) {
      setError(c.writeTooShort);
      return;
    }

    setState("sending");
    setError("");

    try {
      const res = await fetch("/api/qna", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          name: String(data.get("name") ?? ""),
          website: String(data.get("website") ?? ""),
        }),
      });
      const body = (await res.json()) as { ok: boolean; error?: string };

      if (!res.ok || !body.ok) {
        setError(body.error ?? c.writeError);
        setState("idle");
        return;
      }

      form.reset();
      setState("done");
      // 전환 기록. 서버가 받아준 뒤에만 셉니다 — 누름이 아니라
      // 실제로 올라간 글만 세야 숫자가 전화·카카오와 비교됩니다.
      window.gtag?.("event", CONVERSIONS.qna, { placement: "qna-form" });
      // 방금 올린 글이 목록에 보이도록 서버에서 다시 받아옵니다.
      router.refresh();
    } catch {
      setError(c.writeError);
      setState("idle");
    }
  }

  return (
    /**
     * compact 는 이미 카드 안에 들어가 있을 때 씁니다. 바깥 테두리와
     * 큰 제목을 빼 카드가 겹쳐 보이지 않게 합니다.
     */
    <form
      onSubmit={onSubmit}
      className={
        compact ? "" : "rounded-3xl border border-line bg-ink-card p-7 sm:p-9"
      }
    >
      {compact ? null : (
        <>
          <p className="font-serif text-xl font-semibold text-cream sm:text-2xl">
            {c.writeTitle}
          </p>
          <p className="mt-3 text-sm leading-7 text-muted">{c.writeLead}</p>
        </>
      )}

      {/**
       * min-w-0 이 빠지면 가로 스크롤이 생깁니다.
       *
       * textarea 는 cols 기본값 때문에 제 몫의 최소 너비를 들고 있어서,
       * 그리드 칸이 그 폭(485px)까지 벌어집니다. 320px 화면에서 문의
       * 섹션 전체가 밀려 나갔습니다.
       */}
      {/* 이름 칸도 문의 내용과 같은 폭으로. 한 줄에 나란히 두면 이름만
          짧아 보기 어수선합니다. */}
      <div className={`grid min-w-0 gap-4 ${compact ? "" : "mt-7"}`}>
        <label className="block min-w-0">
          <span className="text-xs tracking-[0.2em] text-gold uppercase">
            {c.writeName}
          </span>
          <input
            type="text"
            name="name"
            maxLength={12}
            placeholder={c.writeNamePlaceholder}
            className="mt-2 w-full min-w-0 rounded-xl border border-field bg-ink px-4 py-3 text-sm text-cream placeholder:text-muted focus:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          />
        </label>

        {/**
         * 사람에게는 보이지 않습니다. 자동 등록을 걸러내는 칸입니다.
         *
         * 화면 밖으로 밀어내는 방식(absolute left:-9999px)을 쓰다가
         * 가로 스크롤이 생겼습니다. display:none 이어도 FormData 에는
         * 담기므로 이쪽이 안전합니다.
         */}
        <div className="hidden" aria-hidden>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <label className="block min-w-0">
          <span className="text-xs tracking-[0.2em] text-gold uppercase">
            {c.writeBody}
          </span>
          <textarea
            name="question"
            rows={4}
            maxLength={500}
            placeholder={c.writeBodyPlaceholder}
            /* resize-none — 손잡이를 끌어 칸을 늘리면 옆 칸과 폭이 어긋납니다. */
            className="mt-2 w-full min-w-0 resize-none rounded-xl border border-field bg-ink px-4 py-3 text-sm leading-7 text-cream placeholder:text-muted focus:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          />
        </label>
      </div>

      {/* 칸 아래 안내 문구는 뺐습니다. 전화번호가 섞여 들어오면 서버가
          돌려보내면서 왜 안 되는지 그때 알려 줍니다. */}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={state === "sending"}
          className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-gold-soft disabled:opacity-60"
        >
          {state === "sending" ? c.writeSending : c.writeSubmit}
        </button>
        {state === "done" ? (
          <p className="text-sm text-gold">{c.writeDone}</p>
        ) : null}
        {error ? (
          <p className="text-sm leading-6 text-cream/80">{error}</p>
        ) : null}
      </div>
    </form>
  );
}
