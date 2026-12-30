"use client";

import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

/** Titled, horizontally scrolling product shelf. */
export function FeaturedProducts({
  title,
  subtitle,
  products,
  viewAllHref,
}: {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllHref?: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    el?.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  const arrow =
    "hidden sm:flex absolute top-[30%] z-10 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream shadow-[0_2px_10px_rgba(0,0,0,0.18)]";

  return (
    <section className="mx-auto max-w-[1280px] px-4 my-8 md:my-12">
      <div className="mb-4 flex items-baseline gap-3">
        <h2 className="text-base md:text-xl font-bold text-ink">{title}</h2>
        {viewAllHref && (
          <Link href={viewAllHref} className="text-sm text-link hover:underline">
            View all
          </Link>
        )}
      </div>
      {subtitle && <p className="-mt-3 mb-4 text-sm text-ink-soft">{subtitle}</p>}

      <div className="relative">
        <div
          ref={scrollerRef}
          className="flex gap-2 sm:gap-3 overflow-x-auto scrollbar-none snap-x snap-mandatory"
        >
          {products.map((p) => (
            <div
              key={p.id}
              className="shrink-0 snap-start w-[44%] sm:w-[calc((100%-36px)/4)] lg:w-[calc((100%-60px)/6)]"
            >
              <ProductCard product={p} />
            </div>
          ))}
        </div>
        <button type="button" onClick={() => scroll(-1)} aria-label={`Scroll ${title} back`} className={`${arrow} -left-4`}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label={`Scroll ${title} forward`} className={`${arrow} -right-4`}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
