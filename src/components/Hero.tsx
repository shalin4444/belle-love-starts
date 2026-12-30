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
    bg: "bg-rose",
    text: "text-cream",
    sub: "text-cream/80",
    image: "/products/laneige-lip-sleeping-mask-3g.webp",
  },
  {
    eyebrow: "New Season Edit",
    title: "The Niacinamide Edit",
    body: "Barrier-loving serums and dew drops for a glow that lasts all day.",
    cta: "Shop skincare",
    href: "/shop?category=skincare",
    bg: "bg-blush",
    text: "text-ink",
    sub: "text-ink-soft",
    image: "/products/the-ordinary-niacinamide-10-zinc-1.webp",
  },
  {
    eyebrow: "Just Landed",
    title: "Find Your Signature Scent",
    body: "Layer-ready eau de parfums, discovery sets and travel sprays.",
    cta: "Shop fragrance",
    href: "/shop?category=fragrance",
    bg: "bg-ink",
    text: "text-cream",
    sub: "text-cream/70",
    image: "/products/victorias-secret-harvest-moon-gaze-mist-250ml.webp",
  },
  {
    eyebrow: "Loved Again and Again",
    title: "Shop Bestsellers",
    body: "The serums, cleansers and creams our customers keep repurchasing.",
    cta: "Shop bestsellers",
    href: "/shop",
    bg: "bg-cream-deep",
    text: "text-ink",
    sub: "text-ink-soft",
    image: "/products/cerave-hydrating-hyaluronic-acid-serum-30ml.webp",
  },
  {
    eyebrow: "Beauty From Within",
    title: "Wellness, Inside Out",
    body: "Supplements and tonics to support skin, hair and nails.",
    cta: "Shop wellness",
    href: "/shop?category=wellness",
    bg: "bg-rose-dark",
    text: "text-cream",
    sub: "text-cream/80",
    image: "/products/now-glutathione-skin-brightener-30-capsules.webp",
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
            className={`group relative shrink-0 snap-start overflow-hidden ${s.bg} w-[82vw] sm:w-[46vw] lg:w-[32vw] xl:w-[27vw] flex flex-col`}
          >
            <div className="relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath(s.image)}
                alt={s.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-center">
              <span className={`block text-[11px] font-bold uppercase tracking-[0.15em] mb-2 ${s.sub}`}>
                {s.eyebrow}
              </span>
              <h2 className={`font-retail text-xl sm:text-2xl uppercase leading-tight mb-2 ${s.text}`}>
                {s.title}
              </h2>
              <p className={`text-sm mb-4 max-w-[30ch] ${s.sub}`}>{s.body}</p>
              <span className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide ${s.text} group-hover:gap-2.5 transition-all`}>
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
        className="hidden sm:flex absolute left-3 top-[38%] -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-cream/90 shadow-md hover:bg-cream transition-colors"
      >
        <ChevronLeft className="h-5 w-5 text-ink" />
      </button>
      <button
        type="button"
        onClick={() => scrollByAmount(1)}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-3 top-[38%] -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-cream/90 shadow-md hover:bg-cream transition-colors"
      >
        <ChevronRight className="h-5 w-5 text-ink" />
      </button>
    </section>
  );
}
