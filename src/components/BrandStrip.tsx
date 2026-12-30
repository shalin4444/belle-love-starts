import Link from "next/link";
import { brands } from "@/lib/data";

export function BrandStrip() {
  const top = [...brands].sort((a, b) => b.count - a.count).slice(0, 12);

  return (
    <section className="mx-auto max-w-[1280px] px-4 my-8 md:my-12">
      <h2 className="mb-4 text-base md:text-xl font-bold text-ink">Shop top brands</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {top.map((b) => (
          <Link
            key={b.slug}
            href={`/shop?brand=${b.slug}`}
            className="flex h-20 items-center justify-center rounded-sm border border-line px-3 text-center text-sm font-bold uppercase tracking-wide hover:border-ink transition-colors"
          >
            {b.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
