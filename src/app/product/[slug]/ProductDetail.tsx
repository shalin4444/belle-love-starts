"use client";

import { useState } from "react";
import Link from "next/link";
import { Product } from "@/lib/types";
import { categories, formatLkr } from "@/lib/data";
import { assetPath } from "@/lib/asset-path";
import { ProductArt } from "@/components/ProductArt";
import { LoveButton } from "@/components/LoveButton";
import { useCart } from "@/lib/cart-context";
import { Rating } from "@/components/Rating";
import { descriptionSections } from "@/lib/description";
import { FREE_SHIPPING_OVER_LKR } from "@/lib/store";
import { Minus, Plus, Truck, ShieldCheck, RotateCcw, ChevronRight, ChevronDown } from "lucide-react";

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [variantId, setVariantId] = useState((product.variants.find((v) => v.inStock) ?? product.variants[0]).id);
  const [photo, setPhoto] = useState<string | null>(null);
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
        <ChevronRight className="h-3 w-3 shrink-0" />
        <Link href="/shop" className="hover:text-rose">Shop</Link>
        <ChevronRight className="h-3 w-3 shrink-0" />
        <Link href={`/shop?category=${product.category}`} className="hover:text-rose whitespace-nowrap">
          {categories.find((c) => c.id === product.category)?.label}
        </Link>
        <ChevronRight className="h-3 w-3 shrink-0" />
        <span className="text-ink truncate">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div className="self-start lg:sticky lg:top-40">
          <div className="overflow-hidden bg-cream-deep">
            {product.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={assetPath(photo ?? product.image)} alt={product.name} className="aspect-square w-full object-cover" />
            ) : (
              <ProductArt motif={product.motif} palette={product.palette} className="aspect-square" />
            )}
          </div>
          {product.image && product.gallery && product.gallery.length > 0 && (
            <div className="mt-3 flex gap-2">
              {[product.image, ...product.gallery].map((src, i) => (
                <button
                  key={src}
                  onClick={() => setPhoto(src)}
                  aria-label={`Show photo ${i + 1}`}
                  aria-pressed={src === (photo ?? product.image)}
                  className="h-16 w-16 border border-line aria-pressed:border-ink"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={assetPath(src)} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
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

          <Rating rating={product.rating} count={product.reviewCount} className="mt-3" />

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-2xl font-semibold text-ink">{formatLkr(variant.priceLkr)}</span>
            {product.compareAtLkr && variant.priceLkr === product.priceLkr && (
              <span className="text-base text-ink-soft line-through">{formatLkr(product.compareAtLkr)}</span>
            )}
          </div>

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
            <LoveButton id={product.id} name={product.name} className="h-12 w-12 shrink-0 border border-ink/15" />
          </div>

          <div className="mt-8 space-y-3 border-t border-ink/10 pt-6">
            <div className="flex items-center gap-2.5 text-sm">
              <Truck className="h-4 w-4 shrink-0" />
              <span>
                {variant.priceLkr > FREE_SHIPPING_OVER_LKR
                  ? "Free island-wide delivery"
                  : `Free delivery on orders over ${formatLkr(FREE_SHIPPING_OVER_LKR)}`}
                , 1–4 business days
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <ShieldCheck className="h-4 w-4 shrink-0" /> Koko, Dialog Genie or cash on delivery
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <RotateCcw className="h-4 w-4 shrink-0" />
              <Link href="/shipping" className="underline">7-day returns on unopened items</Link>
            </div>
          </div>

          <div className="mt-8 divide-y divide-line border-y border-line">
            {descriptionSections(product.description).map((section, i) => (
              <details key={section.title + i} open={i === 0} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold [&::-webkit-details-marker]:hidden">
                  {section.title}
                  <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" />
                </summary>
                <div className="mt-2 space-y-2 text-sm leading-relaxed text-ink-soft">
                  {section.lines.map((line, n) => (
                    <p key={n}>{line}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
