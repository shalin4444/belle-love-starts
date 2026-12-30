"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { products, formatLkr } from "@/lib/data";
import { ProductArt } from "@/components/ProductArt";
import { assetPath } from "@/lib/asset-path";
import { cn } from "@/lib/cn";
import { shippingFor, STORE } from "@/lib/store";
import { Lock, ShoppingBag } from "lucide-react";

type PaymentMethod = "koko" | "dialog-genie" | "cod";

export default function CheckoutPage() {
  const { lines, subtotalLkr, discountLkr, clear, hydrated } = useCart();
  const router = useRouter();
  const [payment, setPayment] = useState<PaymentMethod>("koko");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shipping = shippingFor(subtotalLkr - discountLkr);
  const total = subtotalLkr - discountLkr + shipping;

  if (!hydrated) return <div className="py-40" />;

  if (lines.length === 0 && !submitting) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-24 text-center">
        <ShoppingBag className="h-10 w-10 mx-auto text-ink-soft" />
        <h1 className="font-retail text-2xl uppercase tracking-tight mt-5">Nothing to check out yet</h1>
        <Link href="/shop" className="btn-primary inline-block mt-7 px-7 py-3 rounded-full text-sm">
          Browse products
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const form = new FormData(e.currentTarget);
    const checkoutLines = lines
      .map((line) => {
        const product = products.find((p) => p.id === line.productId);
        const variant = product?.variants.find((v) => v.id === line.variantId);
        if (!product || !variant) return null;
        return {
          slug: product.slug,
          variantLabel: variant.label,
          quantity: line.quantity,
        };
      })
      .filter((l): l is NonNullable<typeof l> => l !== null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: checkoutLines,
          shipping: {
            name: form.get("fullName"),
            email: form.get("email"),
            phone: form.get("phone"),
            address: `${form.get("address")}, ${form.get("postalCode")}, ${form.get("province")}`,
            city: form.get("city"),
          },
          paymentMethod: payment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong placing your order.");
        setSubmitting(false);
        return;
      }
      router.push(`/checkout/success?order=${data.orderId}`);
      clear();
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:py-14">
      <h1 className="font-retail text-2xl sm:text-3xl uppercase tracking-tight mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-10">
        <div className="order-2 lg:order-1 lg:col-span-2 space-y-10">
          <section>
            <h2 className="font-bold text-lg mb-4">Contact</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <input required name="fullName" autoComplete="name" aria-label="Full name" placeholder="Full name" className="input" />
              <input required name="email" type="email" autoComplete="email" aria-label="Email address" placeholder="Email address" className="input" />
              <input required name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+ ()\-]{9,}" title="Enter a phone number we can reach you on" aria-label="Phone number" placeholder="Phone number (e.g. 071 234 5678)" className="input sm:col-span-2" />
            </div>
          </section>

          <section>
            <h2 className="font-bold text-lg mb-4">Shipping address</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <input required name="address" autoComplete="street-address" aria-label="Address" placeholder="Address" className="input sm:col-span-2" />
              <input required name="city" autoComplete="address-level2" aria-label="City" placeholder="City" className="input" />
              <input required name="postalCode" autoComplete="postal-code" inputMode="numeric" aria-label="Postal code" placeholder="Postal code" className="input" />
              <select required name="province" aria-label="Province" className="input sm:col-span-2" defaultValue="">
                <option value="" disabled>Province</option>
                <option>Western</option>
                <option>Central</option>
                <option>Southern</option>
                <option>Northern</option>
                <option>Eastern</option>
                <option>North Western</option>
                <option>North Central</option>
                <option>Uva</option>
                <option>Sabaragamuwa</option>
              </select>
            </div>
          </section>

          <section>
            <h2 className="font-bold text-lg mb-4">Payment method</h2>
            <div className="space-y-3">
              {(
                [
                  { id: "koko", label: "Koko", detail: "Pay in 3 interest-free instalments" },
                  { id: "dialog-genie", label: "Dialog Genie", detail: "Pay securely with your Dialog wallet" },
                  { id: "cod", label: "Cash on delivery", detail: "Pay when your order arrives" },
                ] as { id: PaymentMethod; label: string; detail: string }[]
              ).map((opt) => (
                <label
                  key={opt.id}
                  className={cn(
                    "flex items-center gap-4 rounded-sm border px-5 py-4 cursor-pointer transition-colors",
                    payment === opt.id ? "border-ink ring-1 ring-ink" : "border-ink/15"
                  )}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === opt.id}
                    onChange={() => setPayment(opt.id)}
                    className="h-4 w-4 accent-ink"
                  />
                  <div>
                    <p className="text-sm font-medium">{opt.label}</p>
                    <p className="text-xs text-ink-soft">{opt.detail}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {error && <p className="text-sm text-rose" role="alert">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full lg:hidden py-3.5 rounded-full text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <Lock className="h-4 w-4" /> {submitting ? "Placing order…" : `Place order · ${formatLkr(total)}`}
          </button>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-1">
          <div className="rounded-sm bg-cream-deep p-6 lg:sticky lg:top-40">
            <h2 className="font-bold text-lg mb-5">Order summary</h2>
            <div className="space-y-4 max-h-64 overflow-y-auto pr-1 scrollbar-none">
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
                        className="w-14 h-14 bg-cream shrink-0 object-cover"
                      />
                    ) : (
                      <ProductArt motif={product.motif} palette={product.palette} className="w-14 h-14 bg-cream shrink-0" />
                    )}
                    <div className="flex-1 min-w-0 text-sm">
                      <p className="truncate">{product.name}</p>
                      <p className="text-xs text-ink-soft">{variant.label} &times; {line.quantity}</p>
                    </div>
                    <span className="text-sm shrink-0">{formatLkr(variant.priceLkr * line.quantity)}</span>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-ink/10 mt-5 pt-4 space-y-2 text-sm">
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
              <div className="flex justify-between font-semibold text-base pt-2 border-t border-ink/10">
                <span>Total</span>
                <span>{formatLkr(total)}</span>
              </div>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full mt-6 py-3.5 rounded-full text-sm font-medium hidden lg:flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <Lock className="h-4 w-4" /> {submitting ? "Placing order…" : "Place order"}
            </button>
            <p className="text-[11px] text-ink-soft text-center mt-3">
              No payment is taken on this page. Need help? Call {STORE.phone}.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
