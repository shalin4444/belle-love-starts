"use client";

import Link from "next/link";
import { Minus, Plus, X, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { products, formatLkr } from "@/lib/data";
import { ProductArt } from "@/components/ProductArt";
import { assetPath } from "@/lib/asset-path";
import { shippingFor } from "@/lib/store";
import { FreeShippingNote } from "@/components/FreeShippingNote";

export default function CartPage() {
  const { lines, updateQuantity, removeItem, subtotalLkr, discountLkr, hydrated } = useCart();
  const goodsLkr = subtotalLkr - discountLkr;
  const shipping = shippingFor(goodsLkr);

  if (!hydrated) return <div className="py-40" />;

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-24 text-center">
        <ShoppingBag className="h-10 w-10 mx-auto text-ink-soft" />
        <h1 className="font-retail text-2xl uppercase tracking-tight mt-5">Your bag is empty</h1>
        <p className="text-sm text-ink-soft mt-2">Looks like you haven&apos;t added anything yet.</p>
        <Link href="/shop" className="btn-primary inline-block mt-7 px-7 py-3 rounded-full text-sm">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:py-14">
      <h1 className="font-retail text-2xl sm:text-3xl uppercase tracking-tight mb-8">Your bag</h1>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 divide-y divide-ink/10">
          {lines.map((line) => {
            const product = products.find((p) => p.id === line.productId);
            const variant = product?.variants.find((v) => v.id === line.variantId);
            if (!product || !variant) return null;
            return (
              <div key={`${line.productId}-${line.variantId}`} className="flex gap-4 py-6 first:pt-0">
                <Link href={`/product/${product.slug}`} className="shrink-0">
                  {product.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={assetPath(product.image)}
                      alt={product.name}
                      className="w-24 h-24 sm:w-32 sm:h-32 bg-cream-deep object-cover"
                    />
                  ) : (
                    <ProductArt
                      motif={product.motif}
                      palette={product.palette}
                      className="w-24 h-24 sm:w-32 sm:h-32 bg-cream-deep"
                    />
                  )}
                </Link>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex justify-between gap-3">
                    <div>
                      <Link href={`/product/${product.slug}`} className="text-sm font-medium hover:text-rose">
                        {product.name}
                      </Link>
                      <p className="text-xs text-ink-soft mt-0.5">
                        {product.brand} · {variant.label}
                      </p>
                      {!variant.inStock && <p className="text-xs text-rose mt-1">Out of stock — remove to check out</p>}
                    </div>
                    <button
                      onClick={() => removeItem(line.productId, line.variantId)}
                      className="text-ink-soft hover:text-rose shrink-0"
                      aria-label="Remove item"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-3 border border-ink/15 rounded-full px-3 py-1.5">
                      <button onClick={() => updateQuantity(line.productId, line.variantId, line.quantity - 1)} aria-label="Decrease quantity">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-sm w-5 text-center">{line.quantity}</span>
                      <button onClick={() => updateQuantity(line.productId, line.variantId, line.quantity + 1)} aria-label="Increase quantity">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-medium">{formatLkr(variant.priceLkr * line.quantity)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-1">
          <div className="rounded-sm bg-cream-deep p-6 lg:sticky lg:top-40">
            <h2 className="font-bold text-lg mb-4">Order summary</h2>
            <div className="mb-5">
              <FreeShippingNote subtotalLkr={goodsLkr} />
            </div>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-ink-soft">
                <span>Subtotal</span>
                <span>{formatLkr(subtotalLkr)}</span>
              </div>
              {discountLkr > 0 && (
                <div className="flex justify-between text-rose">
                  <span>Extra 20% off sale items</span>
                  <span>−{formatLkr(discountLkr)}</span>
                </div>
              )}
              <div className="flex justify-between text-ink-soft">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : formatLkr(shipping)}</span>
              </div>
            </div>
            <div className="border-t border-ink/10 mt-4 pt-4 flex justify-between font-semibold">
              <span>Total</span>
              <span>{formatLkr(goodsLkr + shipping)}</span>
            </div>
            <Link
              href="/checkout"
              className="btn-primary w-full mt-6 py-3.5 rounded-full text-sm font-medium flex items-center justify-center gap-2"
            >
              Proceed to checkout <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
