import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { db } from "@/db/client";
import { contactMessages } from "@/db/schema";
import { requireAdmin } from "@/lib/require-admin";

export async function GET() {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const messages = await db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(100);
  return NextResponse.json({ messages });
}
