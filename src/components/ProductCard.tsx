"use client";

import Link from "next/link";
import { Product } from "@/lib/types";
import { formatLkr } from "@/lib/data";
import { assetPath } from "@/lib/asset-path";
import { ProductArt } from "./ProductArt";
import { useCart } from "@/lib/cart-context";
import { Star, Heart } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const defaultVariant = product.variants[0];

  return (
    <div className="group relative">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative overflow-hidden rounded-md bg-cream-deep">
          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={assetPath(product.image)}
              alt={product.name}
              className="aspect-square w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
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
          <button
            onClick={(e) => e.preventDefault()}
            className="absolute top-2 right-2 h-7 w-7 rounded-full bg-cream/90 text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:text-rose"
            aria-label={`Add ${product.name} to loves`}
          >
            <Heart className="h-3.5 w-3.5" />
          </button>
          {product.inStock && (
            <button
              onClick={(e) => {
                e.preventDefault();
                addItem(product, defaultVariant.id);
              }}
              className="absolute left-2 right-2 bottom-2 rounded-full bg-ink text-cream text-[11px] font-bold uppercase tracking-wide py-2.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-rose"
            >
              Add to basket
            </button>
          )}
        </div>

        <div className="mt-3 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wide text-ink truncate">{product.brand}</p>
            <h3 className="text-[13px] text-ink-soft leading-snug line-clamp-2 mt-0.5">{product.name}</h3>
          </div>
        </div>

        <div className="mt-1.5 flex items-center gap-1 text-xs text-ink-soft">
          <Star className="h-3 w-3 fill-gold text-gold" />
          <span className="font-medium text-ink">{product.rating}</span>
          <span>({product.reviewCount})</span>
        </div>

        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-sm font-bold text-ink">{formatLkr(product.priceLkr)}</span>
          {product.compareAtLkr && (
            <span className="text-xs text-ink-soft/70 line-through">{formatLkr(product.compareAtLkr)}</span>
          )}
        </div>
      </Link>
    </div>
  );
}
