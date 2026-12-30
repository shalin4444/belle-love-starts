import Link from "next/link";
import { categories } from "@/lib/data";
import { assetPath } from "@/lib/asset-path";

const categoryImage: Record<string, string> = {
  skincare: "/products/cetaphil-oily-skin-cleanser.webp",
  makeup: "/products/revolution-elf-candy-cane-lip-gloss.webp",
  fragrance: "/products/victorias-secret-violet-lily-mist-250ml.webp",
  haircare: "/products/garnier-hair-food-mask-watermelon-400ml.webp",
  "bath-body": "/products/neutrogena-deep-moisture-body-lotion-400ml.webp",
  wellness: "/products/now-glutathione-skin-brightener-30-capsules.webp",
};

export function CategoryStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
      <div className="flex items-end justify-between mb-7">
        <h2 className="font-retail text-xl sm:text-2xl uppercase tracking-tight text-ink">Shop by category</h2>
      </div>
      <div className="flex gap-6 sm:gap-10 overflow-x-auto scrollbar-none pb-1">
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/shop?category=${c.id}`}
            className="group flex flex-col items-center text-center shrink-0 w-20 sm:w-24"
          >
            <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-cream-deep overflow-hidden flex items-center justify-center ring-1 ring-line group-hover:ring-ink transition-all">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath(categoryImage[c.id])}
                alt={c.label}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="text-xs font-bold uppercase tracking-wide text-ink mt-2.5">{c.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
