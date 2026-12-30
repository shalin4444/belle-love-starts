"use client";

import Link from "next/link";
import { useState } from "react";
import { Product } from "@/lib/types";
import { formatLkr } from "@/lib/data";
import { assetPath } from "@/lib/asset-path";
import { ProductArt } from "./ProductArt";
import { useCart } from "@/lib/cart-context";
import { Rating } from "./Rating";
import { cn } from "@/lib/cn";
import { LoveButton } from "./LoveButton";
import { QuickView } from "./QuickView";

// Hidden until hover or keyboard focus on pointer devices; always shown on touch screens.
const reveal =
  "transition-opacity [@media(hover:hover)]:opacity-0 group-hover:opacity-100! group-focus-within:opacity-100!";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const defaultVariant = product.variants[0];
  const [quickView, setQuickView] = useState(false);

  return (
    <div className="group relative">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative overflow-hidden bg-cream-deep">
          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={assetPath(product.image)}
              alt={product.name}
              className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              loading="lazy"
            />
          ) : (
            <ProductArt
              motif={product.motif}
              palette={product.palette}
              className="aspect-square transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
          <div className="absolute top-2 left-2 flex flex-col gap-1 items-start">
            {!product.inStock && (
              <span className="bg-ink-soft text-cream text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm">
                Out of stock
              </span>
            )}
            {product.inStock && product.isNew && (
              <span className="bg-ink text-cream text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm">
                New
              </span>
            )}
            {product.inStock && product.isBestseller && (
              <span className="bg-rose text-cream text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm">
                Bestseller
              </span>
            )}
          </div>
        </div>

        <div className="mt-3 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wide text-ink truncate">{product.brand}</p>
            <h3 className="text-[13px] text-ink-soft leading-snug line-clamp-2 mt-0.5">{product.name}</h3>
          </div>
        </div>

        <Rating rating={product.rating} count={product.reviewCount} className="mt-1.5" />

        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-sm font-bold text-ink">{formatLkr(product.priceLkr)}</span>
          {product.compareAtLkr && (
            <span className="text-xs text-ink-soft/70 line-through">{formatLkr(product.compareAtLkr)}</span>
          )}
        </div>
      </Link>

      {/* Sits over the square image; only the buttons themselves take clicks. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 aspect-square">
        <LoveButton
          id={product.id}
          name={product.name}
          className={cn("pointer-events-auto absolute right-2 top-2 h-8 w-8 bg-cream/90", reveal)}
        />
        <div className={cn("absolute inset-x-2 bottom-2 flex gap-1.5", reveal)}>
          <button
            type="button"
            onClick={() => setQuickView(true)}
            className="pointer-events-auto flex-1 whitespace-nowrap rounded-sm bg-cream py-2 text-xs font-bold text-ink shadow"
          >
            Quick view
          </button>
          {product.inStock && (
            <button
              type="button"
              onClick={() => addItem(product, defaultVariant.id)}
              aria-label={`Add ${product.name} to basket`}
              className="pointer-events-auto rounded-sm bg-ink px-3.5 py-2 text-xs font-bold text-cream shadow hover:bg-rose"
            >
              Add
            </button>
          )}
        </div>
      </div>

      {quickView && <QuickView product={product} onClose={() => setQuickView(false)} />}
    </div>
  );
}
