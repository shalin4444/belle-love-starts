"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { assetPath } from "@/lib/asset-path";
import { cn } from "@/lib/cn";

const slides = [
  {
    title: "Save More on Sale Picks",
    body: "Extra 20% off sale items.",
    href: "/shop?sale=1",
    image: "slide-sale",
    alt: "Belle Love Starts exclusive: extra 20% off sale items",
    panel: "bg-rose-dark text-cream",
  },
  {
    title: "Drink It All In",
    body: "Serums, cleansers and moisturisers for plump, rested skin.",
    href: "/shop?category=skincare",
    image: "hero",
    alt: "The Ordinary hyaluronic acid serum beside green leaves",
    panel: "bg-ink text-cream",
  },
  {
    title: "Your Next Signature Mist",
    body: "Light, layerable body mists for every mood.",
    href: "/shop?category=fragrance",
    image: "slide-fragrance",
    alt: "Three Victoria's Secret fragrance mists",
    panel: "bg-blush text-ink",
  },
  {
    title: "Smooth Operators",
    body: "Shampoos for dry, curly and damaged hair.",
    href: "/shop?category=haircare",
    image: "slide-hair",
    alt: "Three OGX shampoo bottles",
    panel: "bg-gold-soft text-ink",
  },
  {
    title: "Glow From Within",
    body: "Vitamins and daily supplements to round out your routine.",
    href: "/shop?category=wellness",
    image: "slide-wellness",
    alt: "Wellwoman, Goli and Boots supplements",
    panel: "bg-ink text-cream",
  },
];

/** Edge-to-edge strip of campaign cards: 3:2 photo on top, coloured copy block below. */
export function Hero() {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [canScroll, setCanScroll] = useState({ back: false, forward: false });

  const update = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScroll({
      back: el.scrollLeft > 4,
      forward: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    // Fires once on observe, then on every resize.
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 8), behavior: "smooth" });
  };

  const arrow =
    "hidden sm:flex absolute top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-full bg-cream text-ink shadow-[0_2px_10px_rgba(0,0,0,0.25)]";

  return (
    <section aria-label="Featured campaigns" className="relative pt-4">
      <h1 className="sr-only">Belle Love Starts</h1>
      <ul
        ref={scrollerRef}
        onScroll={update}
        className="flex gap-2 overflow-x-auto scrollbar-none snap-x snap-mandatory"
      >
        {slides.map((s) => (
          <li key={s.image} className="flex w-[360px] max-w-[85vw] lg:w-[545px] shrink-0 snap-start">
            <Link href={s.href} className="group flex w-full flex-col overflow-hidden rounded-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={assetPath(`/home/${s.image}.webp`)} alt={s.alt} className="aspect-[3/2] w-full object-cover" />
              <div className={cn("flex-1 px-5 py-5", s.panel)}>
                <h2 className="text-xl lg:text-2xl font-bold leading-tight">{s.title}</h2>
                <p className="mt-2 text-sm lg:text-base">{s.body}</p>
                <p className="mt-3 text-sm font-bold uppercase group-hover:underline">Shop now ▸</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {canScroll.back && (
        <button type="button" onClick={() => scroll(-1)} aria-label="Previous slide" className={`${arrow} left-4`}>
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}
      {canScroll.forward && (
        <button type="button" onClick={() => scroll(1)} aria-label="Next slide" className={`${arrow} right-4`}>
          <ChevronRight className="h-6 w-6" />
        </button>
      )}
    </section>
  );
}
