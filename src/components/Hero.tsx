"use client";

import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { assetPath } from "@/lib/asset-path";

const slides = [
  {
    eyebrow: "Beauty Insider Exclusive",
    title: "Extra 20% Off Sale Items",
    body: "Use code ENJOY20. Free island-wide delivery on every order.",
    cta: "Shop sale",
    href: "/shop",
    image: "/marketing/sale-banner.webp",
  },
  {
    eyebrow: "New Season Edit",
    title: "The Niacinamide Edit",
    body: "Barrier-loving serums and dew drops for a glow that lasts all day.",
    cta: "Shop skincare",
    href: "/shop?category=skincare",
    image: "/marketing/niacinamide-banner.webp",
  },
  {
    eyebrow: "Just Landed",
    title: "Find Your Signature Scent",
    body: "Layer-ready eau de parfums, discovery sets and travel sprays.",
    cta: "Shop fragrance",
    href: "/shop?category=fragrance",
    image: "/marketing/fragrance-banner.webp",
  },
  {
    eyebrow: "Loved Again and Again",
    title: "Shop Bestsellers",
    body: "The serums, cleansers and creams our customers keep repurchasing.",
    cta: "Shop bestsellers",
    href: "/shop",
    image: "/marketing/bestsellers-banner.webp",
  },
  {
    eyebrow: "Beauty From Within",
    title: "Wellness, Inside Out",
    body: "Supplements and tonics to support skin, hair and nails.",
    cta: "Shop wellness",
    href: "/shop?category=wellness",
    image: "/marketing/wellness-banner.webp",
  },
];

export function Hero() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.85, 480);
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section className="relative">
      <div
        ref={scrollerRef}
        className="flex overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth"
      >
        {slides.map((s) => (
          <Link
            key={s.title}
            href={s.href}
            className="group relative shrink-0 snap-start overflow-hidden rounded-sm aspect-[3/4] w-[64vw] sm:w-[36vw] lg:w-[22vw] xl:w-[18vw]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath(s.image)}
              alt={s.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
              <span className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-1.5 text-cream/85">
                {s.eyebrow}
              </span>
              <h2 className="font-retail text-base sm:text-lg uppercase leading-tight mb-1.5 text-cream">
                {s.title}
              </h2>
              <p className="text-xs mb-3 max-w-[26ch] text-cream/80">{s.body}</p>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-cream group-hover:gap-2.5 transition-all">
                {s.cta} <span aria-hidden>›</span>
              </span>
            </div>
          </Link>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scrollByAmount(-1)}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-3 top-[30%] -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-cream/90 shadow-md hover:bg-cream transition-colors"
      >
        <ChevronLeft className="h-5 w-5 text-ink" />
      </button>
      <button
        type="button"
        onClick={() => scrollByAmount(1)}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-3 top-[30%] -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-cream/90 shadow-md hover:bg-cream transition-colors"
      >
        <ChevronRight className="h-5 w-5 text-ink" />
      </button>
    </section>
  );
}
