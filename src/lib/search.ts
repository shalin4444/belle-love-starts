import { Product } from "./types";

/** True when every word of the query appears in the product's brand, name or category. */
export function matchesQuery(product: Product, query: string) {
  const haystack = `${product.brand} ${product.name} ${product.category}`.toLowerCase();
  return query.toLowerCase().split(/\s+/).every((word) => haystack.includes(word));
}
