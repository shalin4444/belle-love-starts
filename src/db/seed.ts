import { db } from "./client";
import { products, productVariants } from "./schema";
import rawProducts from "../lib/generated/products.json";
import imageMap from "../lib/generated/product-images.json";
import type { Product } from "../lib/types";

type RawProduct = Product;

async function seed() {
  console.log(`Seeding ${rawProducts.length} products...`);

  // Clear existing data (dev-friendly, idempotent re-seed)
  await db.delete(productVariants);
  await db.delete(products);

  const imgMap = imageMap as Record<string, string>;
  const list = rawProducts as RawProduct[];

  for (const p of list) {
    const [inserted] = await db
      .insert(products)
      .values({
        slug: p.slug,
        name: p.name,
        brand: p.brand,
        brandSlug: p.brandSlug,
        tagline: p.tagline,
        description: p.description,
        category: p.category,
        motif: p.motif,
        palette: p.palette,
        image: imgMap[p.slug] ?? null,
        priceLkr: p.priceLkr,
        compareAtLkr: p.compareAtLkr ?? null,
        rating: p.rating,
        reviewCount: p.reviewCount,
        isNew: !!p.isNew,
        isBestseller: !!p.isBestseller,
        inStock: p.inStock,
        sku: p.sku ?? null,
        highlights: p.highlights ?? [],
      })
      .returning({ id: products.id });

    if (p.variants?.length) {
      await db.insert(productVariants).values(
        p.variants.map((v) => ({
          productId: inserted.id,
          label: v.label,
          priceLkr: v.priceLkr,
          inStock: v.inStock,
        }))
      );
    }
  }

  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
