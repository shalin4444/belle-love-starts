"use client";

import Link from "next/link";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { products, formatLkr } from "@/lib/data";
import { assetPath } from "@/lib/asset-path";
import { ProductArt } from "./ProductArt";
import { FreeShippingNote } from "./FreeShippingNote";
import { cn } from "@/lib/cn";

export function CartDrawer() {
  const { lines, isOpen, setIsOpen, updateQuantity, removeItem, subtotalLkr, discountLkr } = useCart();

  return (
    <div
      inert={!isOpen}
      className={cn("fixed inset-0 z-50", isOpen ? "pointer-events-auto" : "pointer-events-none")}
    >
      <div
        className={cn(
          "absolute inset-0 bg-ink/40 transition-opacity",
          isOpen ? "opacity-100" : "opacity-0"
        )}
        onClick={() => setIsOpen(false)}
      />
      <div
        className={cn(
          "absolute right-0 top-0 h-full w-full max-w-md bg-cream shadow-2xl flex flex-col transition-transform duration-300",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-line">
          <span className="font-retail uppercase text-base">Your bag ({lines.length})</span>
          <button onClick={() => setIsOpen(false)} aria-label="Close cart">
            <X className="h-5 w-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 text-ink-soft px-8 text-center">
            <ShoppingBag className="h-8 w-8" />
            <p className="text-sm">Your bag is empty.</p>
            <Link
              href="/shop"
              onClick={() => setIsOpen(false)}
              className="mt-2 btn-primary text-sm px-5 py-2.5 rounded-full"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
              {lines.map((line) => {
                const product = products.find((p) => p.id === line.productId);
                const variant = product?.variants.find((v) => v.id === line.variantId);
                if (!product || !variant) return null;
                return (
                  <div key={`${line.productId}-${line.variantId}`} className="flex gap-3">
                    {product.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={assetPath(product.image)}
                        alt={product.name}
                        className="w-20 h-20 shrink-0 bg-cream-deep object-cover"
                      />
                    ) : (
                      <ProductArt
                        motif={product.motif}
                        palette={product.palette}
                        className="w-20 h-20 shrink-0 bg-cream-deep"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/product/${product.slug}`}
                            onClick={() => setIsOpen(false)}
                            className="block text-sm font-medium truncate hover:underline"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs text-ink-soft">{variant.label}</p>
                        </div>
                        <button
                          onClick={() => removeItem(line.productId, line.variantId)}
                          className="text-ink-soft hover:text-rose shrink-0"
                          aria-label="Remove item"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-2 border border-ink/15 rounded-full px-1">
                          <button
                            className="p-1"
                            onClick={() => updateQuantity(line.productId, line.variantId, line.quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs w-4 text-center">{line.quantity}</span>
                          <button
                            className="p-1"
                            onClick={() => updateQuantity(line.productId, line.variantId, line.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm font-medium">{formatLkr(variant.priceLkr * line.quantity)}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-ink/10 px-5 py-5 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-ink-soft">Subtotal</span>
                <span className="font-semibold">{formatLkr(subtotalLkr)}</span>
              </div>
              {discountLkr > 0 && (
                <div className="flex justify-between text-sm text-rose">
                  <span>Extra 20% off sale items</span>
                  <span>−{formatLkr(discountLkr)}</span>
                </div>
              )}
              <FreeShippingNote subtotalLkr={subtotalLkr - discountLkr} />
              <Link
                href="/cart"
                onClick={() => setIsOpen(false)}
                className="block text-center text-sm font-bold underline"
              >
                View bag
              </Link>
              <Link
                href="/checkout"
                onClick={() => setIsOpen(false)}
                className="btn-primary block text-center text-sm py-3 rounded-full"
              >
                Checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
