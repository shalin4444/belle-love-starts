import { Product, ProductCategory, Brand } from "./types";
import rawProducts from "./generated/products.json";
import rawBrands from "./generated/brands.json";

// Real catalog imported from the client's Laravel/MySQL export (dubasrkl_belle),
// cleaned and classified by src/lib/data source script. Product photography is
// still pending (images folder not yet provided), so cards use the abstract
// ProductArt placeholders keyed by inferred category/motif until real photos
// are wired in. Ratings/review counts are placeholders too: the source `rate`
// column wasn't a real star rating, and the only review data found in the old
// DB was bot/comment spam, so there is no real review set to carry over yet.
export const products: Product[] = rawProducts as Product[];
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
