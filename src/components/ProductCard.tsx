"use client";

import Link from "next/link";
import { Product } from "@/lib/types";
import { formatLkr } from "@/lib/data";
import { ProductArt } from "./ProductArt";
import { useCart } from "@/lib/cart-context";
import { Star, Plus } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const defaultVariant = product.variants[0];

  return (
    <div className="group relative">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative overflow-hidden rounded-2xl bg-cream-deep">
          <ProductArt
            motif={product.motif}
            palette={product.palette}
            className="aspect-[4/5] transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div className="absolute top-3 left-3 flex gap-1.5">
            {!product.inStock && (
              <span className="bg-ink-soft text-cream text-[10px] uppercase tracking-wider px-2 py-1 rounded-full">
                Out of stock
              </span>
            )}
            {product.inStock && product.isNew && (
              <span className="bg-ink text-cream text-[10px] uppercase tracking-wider px-2 py-1 rounded-full">
                New
              </span>
            )}
            {product.inStock && product.isBestseller && (
              <span className="bg-gold text-ink text-[10px] uppercase tracking-wider px-2 py-1 rounded-full">
                Bestseller
              </span>
            )}
          </div>
          {product.inStock && (
            <button
              onClick={(e) => {
                e.preventDefault();
                addItem(product, defaultVariant.id);
              }}
              className="absolute bottom-3 right-3 h-9 w-9 rounded-full bg-ink text-cream flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-rose"
              aria-label={`Quick add ${product.name}`}
            >
              <Plus className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mt-3.5 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-rose/80 truncate">{product.brand}</p>
            <h3 className="text-sm font-medium text-ink leading-snug line-clamp-2">{product.name}</h3>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold text-ink">{formatLkr(product.priceLkr)}</span>
            {product.compareAtLkr && (
              <span className="text-xs text-ink-soft/70 line-through">{formatLkr(product.compareAtLkr)}</span>
            )}
          </div>
          <div className="flex items-center gap-1 text-xs text-ink-soft">
            <Star className="h-3 w-3 fill-gold text-gold" />
            {product.rating}
          </div>
        </div>
      </Link>
    </div>
  );
}
