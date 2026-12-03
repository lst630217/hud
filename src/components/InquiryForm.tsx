"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n";

type Status = "idle" | "sending" | "done" | "error";

/**
 * 간단 예약 문의 폼.
 * 실제 알림(메일/슬랙/카카오 알림톡)은 /api/inquiry 라우트에서 연결합니다.
 */
export default function InquiryForm({ d }: { d: Dictionary }) {
  const t = d.contact.form;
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
        body: JSON.stringify({ ...payload, locale: d.locale }),
      });
      const data: { ok?: boolean; error?: string } = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? t.error);

      form.reset();
      setStatus("done");
      setMessage(t.done);
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : t.error);
    }
  }

  const inputClass ="w-full rounded-xl border border-field bg-ink px-4 py-3 text-sm text-cream placeholder:text-muted focus:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs tracking-wider text-muted">{t.name}</span>
          <input
            name="name"
            required
            maxLength={40}
            autoComplete="name"
            placeholder={t.namePlaceholder}
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs tracking-wider text-muted">{t.phone}</span>
          <input
            name="phone"
            required
            maxLength={30}
            inputMode="tel"
            autoComplete="tel"
            placeholder={t.phonePlaceholder}
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs tracking-wider text-muted">{t.visitAt}</span>
          <input
            name="visitAt"
            maxLength={60}
            placeholder={t.visitAtPlaceholder}
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs tracking-wider text-muted">{t.people}</span>
          <input
            name="people"
            maxLength={20}
            inputMode="numeric"
            placeholder={t.peoplePlaceholder}
            className={inputClass}
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-xs tracking-wider text-muted">{t.memo}</span>
        <textarea
          name="memo"
          rows={4}
          maxLength={1000}
          placeholder={t.memoPlaceholder}
          className={`${inputClass} resize-none`}
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-gold py-3.5 text-sm font-bold text-ink transition-colors hover:bg-gold-soft disabled:opacity-60"
      >
        {status === "sending" ? t.sending : t.submit}
      </button>

      {message ? (
        <p
          role="status"
          className={`text-xs leading-7 ${status === "error" ? "text-red-400" : "text-gold"}`}
        >
          {message}
        </p>
      ) : null}

      <p className="text-xs leading-6 text-muted">{t.privacy}</p>
    </form>
  );
}
