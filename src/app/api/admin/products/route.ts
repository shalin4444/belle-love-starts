import { NextResponse } from "next/server";
import { ilike, desc, count } from "drizzle-orm";
import { db } from "@/db/client";
import { products } from "@/db/schema";
import { requireAdmin } from "@/lib/require-admin";

const PAGE_SIZE = 25;

export async function GET(req: Request) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim() ?? "";
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10) || 1);

  const where = q ? ilike(products.name, `%${q}%`) : undefined;

  const [rows, [{ total }]] = await Promise.all([
    db
      .select()
      .from(products)
      .where(where)
      .orderBy(desc(products.createdAt))
      .limit(PAGE_SIZE)
      .offset((page - 1) * PAGE_SIZE),
    db.select({ total: count() }).from(products).where(where),
  ]);

  return NextResponse.json({ products: rows, total, page, pageSize: PAGE_SIZE });
}

export async function POST(req: Request) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const body = await req.json();
  const {
    slug,
    name,
    brand,
    brandSlug,
    category,
    priceLkr,
    tagline,
    description,
  } = body;

  if (!slug || !name || !brand || !category || typeof priceLkr !== "number") {
    return NextResponse.json(
      { error: "slug, name, brand, category and priceLkr are required" },
      { status: 400 }
    );
  }

  const [created] = await db
    .insert(products)
    .values({
      slug,
      name,
      brand,
      brandSlug: brandSlug || brand.toLowerCase().replace(/\s+/g, "-"),
      tagline: tagline ?? "",
      description: description ?? "",
      category,
      priceLkr,
      palette: ["#c6115f", "#f6e4bb"],
    })
    .returning();

  return NextResponse.json({ product: created }, { status: 201 });
}
