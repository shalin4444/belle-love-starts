import { NextResponse } from "next/server";
import { eq, desc } from "drizzle-orm";
import { db } from "@/db/client";
import { orders, orderItems } from "@/db/schema";
import { auth } from "@/auth";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  const userOrders = await db
    .select()
    .from(orders)
    .where(eq(orders.userId, session.user.id))
    .orderBy(desc(orders.createdAt));

  const orderIds = userOrders.map((o) => o.id);

  // Fetch items per order (small dataset — fine to do per-order for a dev-scale store)
  const itemsByOrder = new Map<string, (typeof orderItems.$inferSelect)[]>();
  for (const id of orderIds) {
    itemsByOrder.set(
      id,
      await db.select().from(orderItems).where(eq(orderItems.orderId, id))
    );
  }

  const result = userOrders.map((o) => ({
    id: o.id,
    status: o.status,
    totalLkr: o.totalLkr,
    subtotalLkr: o.subtotalLkr,
    shippingLkr: o.shippingLkr,
    createdAt: o.createdAt,
    items: itemsByOrder.get(o.id) ?? [],
  }));

  return NextResponse.json({ orders: result });
}
