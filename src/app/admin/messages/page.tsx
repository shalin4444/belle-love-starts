"use client";

import { useEffect, useState } from "react";

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[] | null>(null);

  useEffect(() => {
    fetch("/api/admin/messages")
      .then((res) => res.json())
      .then((data) => setMessages(data.messages ?? []));
  }, []);

  if (messages === null) return <p className="text-sm text-ink-soft">Loading…</p>;
  if (messages.length === 0) return <p className="text-sm text-ink-soft">No messages yet.</p>;

  return (
    <ul className="max-w-2xl space-y-4">
      {messages.map((m) => (
        <li key={m.id} className="rounded-sm border border-line p-5">
          <p className="text-sm font-bold">{m.subject || "No subject"}</p>
          <p className="text-xs text-ink-soft">
            {m.name} ·{" "}
            <a href={`mailto:${m.email}`} className="underline">{m.email}</a> ·{" "}
            {new Date(m.createdAt).toLocaleString()}
          </p>
          <p className="mt-3 whitespace-pre-line text-sm">{m.message}</p>
        </li>
      ))}
    </ul>
  );
}
