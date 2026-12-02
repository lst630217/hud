"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { QNA_COPY as c } from "@/lib/qna";

/**
 * 공개 게시판 글쓰기.
 *
 * 전화번호를 받지 않습니다. 여기 적힌 내용은 그대로 공개되고 검색엔진에
 * 색인되므로, 연락처가 필요한 이야기는 전화와 카카오톡으로 가야 합니다.
 * 서버에서도 전화번호 꼴이 섞여 있으면 돌려보냅니다.
 */
export default function QnaForm({ compact = false }: { compact?: boolean }) {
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

      <div
        className={`grid gap-4 sm:grid-cols-[14rem_1fr] ${compact ? "" : "mt-7"}`}
      >
        <label className="block">
          <span className="text-xs tracking-[0.2em] text-gold uppercase">
            {c.writeName}
          </span>
          <input
            type="text"
            name="name"
            maxLength={12}
            placeholder={c.writeNamePlaceholder}
            className="mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-muted/70 focus:border-gold focus:outline-none"
          />
        </label>

        {/* 사람에게는 보이지 않습니다. 자동 등록을 걸러내는 칸입니다. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="pointer-events-none absolute left-[-9999px] h-0 w-0 opacity-0"
        />

        <label className="block sm:col-span-2">
          <span className="text-xs tracking-[0.2em] text-gold uppercase">
            {c.writeBody}
          </span>
          <textarea
            name="question"
            rows={4}
            maxLength={500}
            placeholder={c.writeBodyPlaceholder}
            className="mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm leading-7 text-cream placeholder:text-muted/70 focus:border-gold focus:outline-none"
          />
        </label>
      </div>

      {compact ? (
        <p className="mt-4 text-xs leading-6 text-muted">{c.writeLead}</p>
      ) : null}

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
