import { NextResponse } from "next/server";
import { inArray } from "drizzle-orm";
import { db } from "@/db/client";
import { products, productVariants, orders, orderItems } from "@/db/schema";
import { auth } from "@/auth";
import { saleDiscountFor, shippingFor } from "@/lib/store";

interface CheckoutLine {
  slug: string;
  variantLabel: string;
  quantity: number;
}

export async function POST(req: Request) {
  let body: {
    lines?: CheckoutLine[];
    shipping?: {
      name?: string;
      email?: string;
      phone?: string;
      address?: string;
      city?: string;
    };
    paymentMethod?: string;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const lines = body.lines ?? [];
  const shipping = body.shipping ?? {};

  if (!lines.length) {
    return NextResponse.json({ error: "Your cart is empty" }, { status: 400 });
  }
  if (!shipping.name || !shipping.address || !shipping.city) {
    return NextResponse.json({ error: "Missing shipping details" }, { status: 400 });
  }

  const session = await auth();
  if (!session?.user && !shipping.email) {
    return NextResponse.json(
      { error: "An email address is required for guest checkout" },
      { status: 400 }
    );
  }

  const slugs = [...new Set(lines.map((l) => l.slug))];
  const dbProducts = await db.select().from(products).where(inArray(products.slug, slugs));
  const productBySlug = new Map(dbProducts.map((p) => [p.slug, p]));

  const productIds = dbProducts.map((p) => p.id);
  const dbVariants = productIds.length
    ? await db.select().from(productVariants).where(inArray(productVariants.productId, productIds))
    : [];

  type ResolvedLine = {
    productId: string;
    variantId: string;
    productName: string;
    variantLabel: string;
    unitPriceLkr: number;
    quantity: number;
  };

  const resolved: ResolvedLine[] = [];

  for (const line of lines) {
    const product = productBySlug.get(line.slug);
    if (!product) {
      return NextResponse.json(
        { error: `Product not found: ${line.slug}` },
        { status: 404 }
      );
    }
    const variant = dbVariants.find(
      (v) => v.productId === product.id && v.label === line.variantLabel
    );
    if (!variant) {
      return NextResponse.json(
        { error: `Variant not found: ${line.slug} (${line.variantLabel})` },
        { status: 404 }
      );
    }
    if (!variant.inStock || !product.inStock) {
      return NextResponse.json(
        { error: `${product.name} (${variant.label}) is out of stock` },
        { status: 409 }
      );
    }
    const quantity = Math.max(1, Math.min(99, Math.floor(line.quantity) || 1));
    resolved.push({
      productId: product.id,
      variantId: variant.id,
      productName: product.name,
      variantLabel: variant.label,
      unitPriceLkr: variant.priceLkr, // server-trusted price, never from the client
      quantity,
    });
  }

  const subtotalLkr = resolved.reduce((sum, l) => sum + l.unitPriceLkr * l.quantity, 0);
  const discountLkr = saleDiscountFor(
    resolved.map((l) => ({
      priceLkr: l.unitPriceLkr,
      basePriceLkr: dbProducts.find((p) => p.id === l.productId)?.priceLkr,
      compareAtLkr: dbProducts.find((p) => p.id === l.productId)?.compareAtLkr,
      quantity: l.quantity,
    })),
  );
  // Free delivery is judged on what the shopper actually pays for the goods.
  const shippingLkr = shippingFor(subtotalLkr - discountLkr);
  const totalLkr = subtotalLkr - discountLkr + shippingLkr;

  const [order] = await db
    .insert(orders)
    .values({
      userId: session?.user?.id ?? null,
      guestEmail: session?.user ? null : shipping.email!,
      status: "pending", // no payment gateway is connected, so nothing has been paid
      subtotalLkr,
      shippingLkr,
      totalLkr,
      shippingName: shipping.name,
      shippingAddress: shipping.address,
      shippingCity: shipping.city,
      shippingPhone: shipping.phone ?? null,
      paymentMethod: body.paymentMethod ?? "mock",
    })
    .returning({ id: orders.id });

  await db.insert(orderItems).values(
    resolved.map((l) => ({
      orderId: order.id,
      productId: l.productId,
      variantId: l.variantId,
      productName: l.productName,
      variantLabel: l.variantLabel,
      unitPriceLkr: l.unitPriceLkr,
      quantity: l.quantity,
    }))
  );

  return NextResponse.json({ orderId: order.id, totalLkr }, { status: 201 });
}
