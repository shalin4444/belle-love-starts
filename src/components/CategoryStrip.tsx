import Link from "next/link";
import { categories } from "@/lib/data";
import { assetPath } from "@/lib/asset-path";

/** Row of compact link tiles: 90px picture beside the category name. */
export function CategoryStrip() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 my-8 md:my-12">
      <h2 className="mb-4 text-base md:text-xl font-bold text-ink">Shop by category</h2>
      <div className="flex gap-2 sm:gap-3 overflow-x-auto scrollbar-none">
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/shop?category=${c.id}`}
            className="flex shrink-0 grow items-center gap-3 overflow-hidden rounded-sm border border-line pr-4 hover:border-ink"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetPath(`/home/tile-${c.id}.webp`)} alt="" loading="lazy" className="h-[90px] w-[90px] object-cover" />
            <span className="whitespace-nowrap text-sm font-bold text-ink">{c.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
