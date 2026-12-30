"use client";

import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/data";
import { useLoves } from "@/lib/loves";

export function LovesView() {
  const { ids } = useLoves();
  const loved = ids.flatMap((id) => products.find((p) => p.id === id) ?? []);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10">
      <h1 className="font-retail text-2xl sm:text-3xl uppercase tracking-tight">Loves</h1>
      <p className="mt-1 text-sm text-ink-soft">Saved on this device.</p>

      {loved.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-sm text-ink-soft">Nothing saved yet. Tap the heart on any product.</p>
          <Link href="/shop" className="mt-5 inline-block rounded-full bg-ink px-8 py-3 text-sm font-bold text-cream">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4 lg:grid-cols-6">
          {loved.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
