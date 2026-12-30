import { NextResponse } from "next/server";
import { desc, count } from "drizzle-orm";
import { db } from "@/db/client";
import { orders } from "@/db/schema";
import { requireAdmin } from "@/lib/require-admin";

const PAGE_SIZE = 25;

export async function GET(req: Request) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const { searchParams } = new URL(req.url);
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10) || 1);

  const [rows, [{ total }]] = await Promise.all([
    db
      .select()
      .from(orders)
      .orderBy(desc(orders.createdAt))
      .limit(PAGE_SIZE)
      .offset((page - 1) * PAGE_SIZE),
    db.select({ total: count() }).from(orders),
  ]);

  return NextResponse.json({ orders: rows, total, page, pageSize: PAGE_SIZE });
}
