import { Product, ProductCategory, Brand } from "./types";
import rawProducts from "./generated/products.json";
import rawBrands from "./generated/brands.json";
import productImages from "./generated/product-images.json";

// Real catalog imported from the client's Laravel/MySQL export (dubasrkl_belle),
// cleaned and classified by src/lib/data source script. Product photography is
// sourced from the live bellelovestarts.com storefront, matched by slug (and a
// handful of malformed legacy slugs would need a name-based match instead) —
// see product-images.json. 419 of 437 products have a real photo; the rest
// (currently delisted on the source site) fall back to the ProductArt
// placeholder. Ratings/review counts are placeholders too: the source `rate`
// column wasn't a real star rating, and the only review data found in the old
// DB was bot/comment spam, so there is no real review set to carry over yet.
const imageMap = productImages as Record<string, string>;
export const products: Product[] = (rawProducts as Product[]).map((p) => ({
  ...p,
  image: imageMap[p.slug],
}));
export const brands: Brand[] = rawBrands as Brand[];

export const categories: { id: ProductCategory; label: string; blurb: string }[] = [
  { id: "skincare", label: "Skincare", blurb: "Serums, moisturisers & daily essentials" },
  { id: "haircare", label: "Haircare", blurb: "Wash, treat & style" },
  { id: "makeup", label: "Makeup", blurb: "Complexion, lips & eyes" },
  { id: "fragrance", label: "Fragrance", blurb: "Signature scents & body mists" },
  { id: "bath-body", label: "Bath & Body", blurb: "Everyday rituals" },
  { id: "wellness", label: "Wellness", blurb: "Vitamins & daily supplements" },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, count = 4) {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, count);
}

export function getProductsByBrand(brandSlug: string) {
  return products.filter((p) => p.brandSlug === brandSlug);
}

export function formatLkr(amount: number) {
  return `Rs. ${amount.toLocaleString("en-LK")}`;
}
