import type { Metadata } from "next";
import Link from "next/link";
import { brands } from "@/lib/data";

export const metadata: Metadata = { title: "All brands | Belle Love Starts" };

export default function BrandsPage() {
  const groups = new Map<string, typeof brands>();
  for (const b of [...brands].sort((a, z) => a.name.localeCompare(z.name))) {
    const first = b.name[0].toUpperCase();
    const letter = /[A-Z]/.test(first) ? first : "#";
    groups.set(letter, [...(groups.get(letter) ?? []), b]);
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:py-14">
      <h1 className="font-retail text-2xl sm:text-3xl uppercase tracking-tight">Brands A–Z</h1>
      <p className="mt-2 text-sm text-ink-soft">{brands.length} brands</p>

      <nav aria-label="Jump to letter" className="mt-6 flex flex-wrap gap-1 border-y border-line py-3">
        {[...groups.keys()].map((l) => (
          <a key={l} href={`#brand-${l}`} className="grid h-9 w-9 place-items-center rounded-sm text-sm font-bold hover:bg-cream-deep">
            {l}
          </a>
        ))}
      </nav>

      {[...groups].map(([letter, list]) => (
        <section key={letter} id={`brand-${letter}`} className="scroll-mt-40 border-b border-line py-6">
          <h2 className="mb-3 text-xl font-bold">{letter}</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm md:grid-cols-4">
            {list.map((b) => (
              <li key={b.slug}>
                <Link href={`/shop?brand=${b.slug}`} className="hover:underline">
                  {b.name} <span className="text-ink-soft">({b.count})</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
