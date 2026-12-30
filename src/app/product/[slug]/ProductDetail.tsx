"use client";

import { useState } from "react";
import Link from "next/link";
import { Product } from "@/lib/types";
import { formatLkr } from "@/lib/data";
import { assetPath } from "@/lib/asset-path";
import { ProductArt } from "@/components/ProductArt";
import { useCart } from "@/lib/cart-context";
import { Star, Minus, Plus, Truck, ShieldCheck, ChevronRight } from "lucide-react";

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const variant = product.variants.find((v) => v.id === variantId)!;

  const handleAdd = () => {
    addItem(product, variantId, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div>
      <nav className="flex items-center gap-1.5 text-xs text-ink-soft mb-8">
        <Link href="/" className="hover:text-rose">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/shop" className="hover:text-rose">Shop</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div className="rounded-md bg-cream-deep overflow-hidden">
          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={assetPath(product.image)}
              alt={product.name}
              className="aspect-square w-full object-contain"
            />
          ) : (
            <ProductArt motif={product.motif} palette={product.palette} className="aspect-square" />
          )}
        </div>

        <div>
          <div className="flex gap-1.5 mb-3">
            {!product.inStock && (
              <span className="bg-ink-soft text-cream text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm">
                Out of stock
              </span>
            )}
            {product.inStock && product.isNew && (
              <span className="bg-ink text-cream text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm">New</span>
            )}
            {product.inStock && product.isBestseller && (
              <span className="bg-rose text-cream text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm">Bestseller</span>
            )}
          </div>

          <Link
            href={`/shop?brand=${product.brandSlug}`}
            className="text-xs font-bold uppercase tracking-wider text-ink hover:text-rose"
          >
            {product.brand}
          </Link>
          <h1 className="font-retail text-2xl sm:text-3xl text-ink leading-tight mt-1">{product.name}</h1>
          {product.sku && <p className="text-ink-soft/60 mt-1 text-xs">SKU: {product.sku}</p>}

          <div className="flex items-center gap-2 mt-3 text-sm">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${i < Math.round(product.rating) ? "fill-gold text-gold" : "text-ink/20"}`}
                />
              ))}
            </div>
            <span className="text-ink-soft">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-2xl font-semibold text-ink">{formatLkr(variant.priceLkr)}</span>
            {product.compareAtLkr && (
              <span className="text-base text-ink-soft line-through">{formatLkr(product.compareAtLkr)}</span>
            )}
          </div>

          <p className="mt-5 text-sm text-ink-soft leading-relaxed whitespace-pre-line">{product.description}</p>

          {product.highlights.length > 0 && (
            <ul className="mt-5 space-y-1.5">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm text-ink-soft">
                  <span className="h-1 w-1 rounded-full bg-rose" /> {h}
                </li>
              ))}
            </ul>
          )}

          {product.variants.length > 1 && (
            <div className="mt-7">
              <p className="text-xs uppercase tracking-wider text-ink-soft mb-2.5">
                {product.variants[0].label.includes("Shade") ? "Shade" : "Size"}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    disabled={!v.inStock}
                    onClick={() => setVariantId(v.id)}
                    className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                      v.id === variantId
                        ? "bg-ink text-cream border-ink"
                        : v.inStock
                        ? "border-ink/20 hover:border-ink"
                        : "border-ink/10 text-ink-soft/50 line-through cursor-not-allowed"
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-7 flex items-center gap-4">
            <div className="flex items-center gap-3 border border-ink/15 rounded-full px-3 py-2.5">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="text-sm w-5 text-center">{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)} aria-label="Increase quantity">
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              onClick={handleAdd}
              disabled={!variant.inStock}
              className="btn-primary flex-1 py-3.5 rounded-full text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {!variant.inStock ? "Out of stock" : added ? "Added to bag ✓" : "Add to bag"}
            </button>
          </div>

          <div className="mt-8 space-y-3 border-t border-ink/10 pt-6">
            <div className="flex items-center gap-2.5 text-sm text-ink-soft">
              <Truck className="h-4 w-4 text-rose" /> Island-wide delivery, 2–4 business days
            </div>
            <div className="flex items-center gap-2.5 text-sm text-ink-soft">
              <ShieldCheck className="h-4 w-4 text-rose" /> Pay with Koko or Dialog Genie at checkout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
