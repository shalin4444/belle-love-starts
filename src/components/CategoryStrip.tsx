import Link from "next/link";
import { categories } from "@/lib/data";
import { ProductArt } from "./ProductArt";
import { ProductMotif } from "@/lib/types";

const categoryMotif: Record<string, ProductMotif> = {
  skincare: "dropper",
  makeup: "lipstick",
  fragrance: "spray",
  haircare: "bottle",
  "bath-body": "jar",
  wellness: "capsule",
};
const categoryPalette: Record<string, [string, string]> = {
  skincare: ["#c6115f", "#f6e4bb"],
  makeup: ["#9c0e4b", "#e0a52c"],
  fragrance: ["#0c0c0d", "#c6115f"],
  haircare: ["#e0a52c", "#0c0c0d"],
  "bath-body": ["#f6e4bb", "#c6115f"],
  wellness: ["#6b6b70", "#f6e4bb"],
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
              <ProductArt
                motif={categoryMotif[c.id]}
                palette={categoryPalette[c.id]}
                className="h-12 w-10 sm:h-14 sm:w-11 transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </div>
            <span className="text-xs font-bold uppercase tracking-wide text-ink mt-2.5">{c.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
