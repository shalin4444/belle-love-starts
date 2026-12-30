"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Rating } from "./Rating";
import { Product } from "@/lib/types";
import { formatLkr } from "@/lib/data";
import { assetPath } from "@/lib/asset-path";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/cn";
import { ProductArt } from "./ProductArt";
import { LoveButton } from "./LoveButton";

export function QuickView({ product, onClose }: { product: Product; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { addItem } = useCart();
  const [variantId, setVariantId] = useState(
    (product.variants.find((v) => v.inStock) ?? product.variants[0]).id
  );
  const variant = product.variants.find((v) => v.id === variantId)!;
  const available = product.inStock && variant.inStock;

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      // A click whose target is the dialog itself landed on the backdrop.
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-label={`Quick view: ${product.name}`}
      className="m-auto w-[min(820px,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-md bg-cream p-0 text-ink backdrop:bg-ink/60"
    >
      <div className="relative grid gap-6 p-5 sm:grid-cols-2 sm:p-7">
        <button type="button" onClick={close} aria-label="Close quick view" className="absolute right-3 top-3 p-1">
          <X className="h-5 w-5" />
        </button>

        <div className="self-start overflow-hidden bg-cream-deep">
          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={assetPath(product.image)} alt={product.name} className="aspect-square w-full object-contain" />
          ) : (
            <ProductArt motif={product.motif} palette={product.palette} className="aspect-square" />
          )}
        </div>

        <div className="flex flex-col sm:pt-6">
          <p className="text-sm font-bold uppercase">{product.brand}</p>
          <h2 className="mt-1 text-xl leading-snug">{product.name}</h2>

          <Rating rating={product.rating} count={product.reviewCount} className="mt-2" />

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-lg font-bold">{formatLkr(variant.priceLkr)}</span>
            {product.compareAtLkr && product.compareAtLkr > variant.priceLkr && (
              <span className="text-sm text-ink-soft line-through">{formatLkr(product.compareAtLkr)}</span>
            )}
          </div>

          {product.variants.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  disabled={!v.inStock}
                  aria-pressed={v.id === variantId}
                  onClick={() => setVariantId(v.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:line-through disabled:opacity-40",
                    v.id === variantId ? "border-ink bg-ink text-cream" : "border-line hover:border-ink"
                  )}
                >
                  {v.label}
                </button>
              ))}
            </div>
          )}

          <p className="mt-4 line-clamp-4 whitespace-pre-line text-sm text-ink-soft">{product.description}</p>

          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              disabled={!available}
              onClick={() => {
                addItem(product, variantId);
                close();
              }}
              className="flex-1 rounded-full bg-ink py-3 text-sm font-bold text-cream hover:bg-rose disabled:cursor-not-allowed disabled:opacity-40"
            >
              {available ? "Add to basket" : "Out of stock"}
            </button>
            <LoveButton id={product.id} name={product.name} className="h-11 w-11 border border-line" />
          </div>

          <Link href={`/product/${product.slug}`} onClick={close} className="mt-4 text-sm text-link hover:underline">
            View full details
          </Link>
        </div>
      </div>
    </dialog>
  );
}
