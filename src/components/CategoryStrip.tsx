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
  skincare: ["#a23b55", "#e7d2a7"],
  makeup: ["#7e2c41", "#c7973f"],
  fragrance: ["#241c1f", "#a23b55"],
  haircare: ["#c7973f", "#241c1f"],
  "bath-body": ["#e7d2a7", "#a23b55"],
  wellness: ["#55474a", "#e7d2a7"],
};

export function CategoryStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="flex items-end justify-between mb-8">
        <h2 className="font-display text-2xl sm:text-3xl text-ink">Shop by category</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/shop?category=${c.id}`}
            className="group rounded-2xl bg-cream-deep p-5 flex flex-col items-center text-center hover:shadow-md transition-shadow"
          >
            <ProductArt
              motif={categoryMotif[c.id]}
              palette={categoryPalette[c.id]}
              className="h-20 w-16 mb-3 transition-transform duration-300 group-hover:-translate-y-1"
            />
            <span className="text-sm font-medium text-ink">{c.label}</span>
            <span className="text-xs text-ink-soft mt-0.5 hidden sm:block">{c.blurb}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
