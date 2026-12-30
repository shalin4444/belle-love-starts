import { Product, ProductCategory, Brand } from "./types";
import rawProducts from "./generated/products.json";
import rawBrands from "./generated/brands.json";
import productImages from "./generated/product-images.json";

// Catalogue originally imported from the store's database export, then synced
// with prices, sizes, stock and sale prices from bellelovestarts.com. There are
// no genuine reviews to show yet, so reviewCount is 0 and stars stay hidden.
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
  { id: "baby-care", label: "Baby Care", blurb: "Feeding, bathing & mum essentials" },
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
