import { NextResponse } from "next/server";
import { db } from "@/db/client";
import { contactMessages } from "@/db/schema";

const field = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  // "website" is a hidden field people never see; bots fill it in.
  if (field(body.website, 200)) return NextResponse.json({ ok: true });

  const name = field(body.name, 100);
  const email = field(body.email, 200);
  const subject = field(body.subject, 150);
  const message = field(body.message, 4000);

  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
    return NextResponse.json({ error: "Please add your name, a valid email and a message." }, { status: 400 });
  }

  await db.insert(contactMessages).values({ name, email, subject, message });
  return NextResponse.json({ ok: true }, { status: 201 });
}
