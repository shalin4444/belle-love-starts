import Link from "next/link";
import { categories } from "@/lib/data";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-24 text-center">
      <h1 className="font-retail text-2xl sm:text-3xl uppercase tracking-tight">We can&apos;t find that page</h1>
      <p className="mt-2 text-sm text-ink-soft">It may have moved, or the product is no longer listed.</p>
      <Link href="/shop" className="btn-primary mt-7 inline-block rounded-full px-7 py-3 text-sm font-bold">
        Shop all products
      </Link>
      <ul className="mt-10 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <li key={c.id}>
            <Link href={`/shop?category=${c.id}`} className="inline-block rounded-full border border-line px-4 py-2 text-sm hover:border-ink">
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
