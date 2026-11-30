"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "done" | "error";

/**
 * 간단 예약 문의 폼.
 * 실제 알림(메일/슬랙/카카오 알림톡)은 /api/inquiry 라우트에서 연결합니다.
 */
export default function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));

    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data: { ok?: boolean; error?: string } = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? "전송에 실패했습니다.");
      }

      form.reset();
      setStatus("done");
      setMessage("문의가 접수되었습니다. 확인 후 바로 연락드리겠습니다.");
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : "전송에 실패했습니다. 전화로 문의해 주세요.",
      );
    }
  }

  const inputClass =
    "w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm text-cream placeholder:text-muted/70 focus:border-gold focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs tracking-wider text-muted">
            성함
          </span>
          <input
            name="name"
            required
            maxLength={40}
            autoComplete="name"
            placeholder="홍길동"
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs tracking-wider text-muted">
            연락처
          </span>
          <input
            name="phone"
            required
            maxLength={30}
            inputMode="tel"
            autoComplete="tel"
            placeholder="010-0000-0000"
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs tracking-wider text-muted">
            방문 희망일시
          </span>
          <input
            name="visitAt"
            maxLength={60}
            placeholder="예) 금요일 저녁 8시"
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs tracking-wider text-muted">
            인원
          </span>
          <input
            name="people"
            maxLength={20}
            inputMode="numeric"
            placeholder="예) 4명"
            className={inputClass}
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-xs tracking-wider text-muted">
          요청사항
        </span>
        <textarea
          name="memo"
          rows={4}
          maxLength={1000}
          placeholder="픽업 출발지, 모임 성격, 원하시는 주류 등을 적어주세요."
          className={`${inputClass} resize-none`}
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-gold py-3.5 text-sm font-bold text-ink transition-colors hover:bg-gold-soft disabled:opacity-60"
      >
        {status === "sending" ? "전송 중..." : "문의 보내기"}
      </button>

      {message ? (
        <p
          role="status"
          className={`text-xs leading-6 ${
            status === "error" ? "text-red-400" : "text-gold"
          }`}
        >
          {message}
        </p>
      ) : null}

      <p className="text-[11px] leading-5 text-muted">
        입력하신 정보는 예약 확인 목적으로만 사용되며, 처리 후 지체 없이
        파기합니다. 급하신 경우 전화 또는 카카오톡으로 문의해 주세요.
      </p>
    </form>
  );
}
