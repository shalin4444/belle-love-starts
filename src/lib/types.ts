export type ProductCategory =
  | "skincare"
  | "makeup"
  | "fragrance"
  | "haircare"
  | "bath-body"
  | "wellness"
  | "baby-care";

export type ProductMotif =
  | "bottle"
  | "jar"
  | "lipstick"
  | "compact"
  | "dropper"
  | "spray"
  | "capsule";

export interface ProductVariant {
  id: string;
  label: string; // e.g. "30ml", "Shade: Rosewood"
  priceLkr: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  brandSlug: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  motif: ProductMotif;
  palette: [string, string]; // gradient pair for placeholder art
  image?: string; // real product photo path, when sourced from the original site
  gallery?: string[]; // further photos, shown under the main one
  priceLkr: number;
  compareAtLkr?: number | null;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isBestseller?: boolean;
  inStock: boolean;
  sku?: string;
  variants: ProductVariant[];
  highlights: string[];
}

export interface Brand {
  slug: string;
  name: string;
  count: number;
}

export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
}
