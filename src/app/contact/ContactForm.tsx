"use client";

import { useState } from "react";
import { STORE } from "@/lib/store";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      if (!res.ok) throw new Error((await res.json()).error);
      setState("sent");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : `We couldn't send that. Email ${STORE.email} instead.`);
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-sm border border-line p-6" role="status">
        <p className="font-bold">Message received</p>
        <p className="mt-1 text-sm text-ink-soft">We&apos;ll reply to the email address you gave us.</p>
        <button onClick={() => setState("idle")} className="mt-4 text-sm font-bold underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-xs font-bold">
          Full name
          <input required name="name" autoComplete="name" maxLength={100} className="input mt-1.5 font-normal" />
        </label>
        <label className="block text-xs font-bold">
          Email address
          <input required name="email" type="email" autoComplete="email" maxLength={200} className="input mt-1.5 font-normal" />
        </label>
      </div>
      <label className="block text-xs font-bold">
        Subject
        <input name="subject" maxLength={150} className="input mt-1.5 font-normal" />
      </label>
      <label className="block text-xs font-bold">
        Message
        <textarea required name="message" rows={6} maxLength={4000} className="input mt-1.5 font-normal" />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error && <p className="text-sm text-rose" role="alert">{error}</p>}
      <button disabled={state === "sending"} className="btn-primary px-8 py-3 rounded-full text-sm font-bold disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
