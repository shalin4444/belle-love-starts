"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products, categories, brands } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { ProductCategory } from "@/lib/types";
import { SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/cn";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

const TOP_BRANDS_SHOWN = 12;

export function ShopView() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") as ProductCategory | null;
  const initialBrand = searchParams.get("brand");

  const [activeCategories, setActiveCategories] = useState<ProductCategory[]>(
    initialCategory ? [initialCategory] : []
  );
  const [activeBrands, setActiveBrands] = useState<string[]>(initialBrand ? [initialBrand] : []);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showAllBrands, setShowAllBrands] = useState(false);
  const [sort, setSort] = useState<SortKey>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleCategory = (id: ProductCategory) => {
    setActiveCategories((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]));
  };
  const toggleBrand = (slug: string) => {
    setActiveBrands((prev) => (prev.includes(slug) ? prev.filter((b) => b !== slug) : [...prev, slug]));
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (activeCategories.length > 0 && !activeCategories.includes(p.category)) return false;
      if (activeBrands.length > 0 && !activeBrands.includes(p.brandSlug)) return false;
      if (inStockOnly && !p.inStock) return false;
      return true;
    });
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.priceLkr - b.priceLkr);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.priceLkr - a.priceLkr);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        list = [...list].sort((a, b) => Number(b.inStock) - Number(a.inStock));
    }
    return list;
  }, [activeCategories, activeBrands, inStockOnly, sort]);

  const visibleBrands = showAllBrands ? brands : brands.slice(0, TOP_BRANDS_SHOWN);

  const FilterPanel = (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-ink mb-3">Category</p>
        <div className="space-y-2">
          {categories.map((c) => (
            <label key={c.id} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={activeCategories.includes(c.id)}
                onChange={() => toggleCategory(c.id)}
                className="h-4 w-4 rounded border-ink/30 text-rose focus:ring-rose"
              />
              {c.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-ink mb-3">Brand</p>
        <div className="space-y-2 max-h-72 overflow-y-auto pr-1 scrollbar-none">
          {visibleBrands.map((b) => (
            <label key={b.slug} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={activeBrands.includes(b.slug)}
                onChange={() => toggleBrand(b.slug)}
                className="h-4 w-4 rounded border-ink/30 text-rose focus:ring-rose"
              />
              <span className="flex-1">{b.name}</span>
              <span className="text-ink-soft/60 text-xs">{b.count}</span>
            </label>
          ))}
        </div>
        {brands.length > TOP_BRANDS_SHOWN && (
          <button
            onClick={() => setShowAllBrands((v) => !v)}
            className="text-xs text-rose mt-2 hover:underline"
          >
            {showAllBrands ? "Show fewer brands" : `Show all ${brands.length} brands`}
          </button>
        )}
      </div>

      <div>
        <label className="flex items-center gap-2.5 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={() => setInStockOnly((v) => !v)}
            className="h-4 w-4 rounded border-ink/30 text-rose focus:ring-rose"
          />
          In stock only
        </label>
      </div>
    </div>
  );

  const activeFilterCount = activeCategories.length + activeBrands.length + (inStockOnly ? 1 : 0);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="mb-8">
        <h1 className="font-retail text-2xl sm:text-3xl uppercase tracking-tight text-ink">Shop all</h1>
        <p className="text-sm text-ink-soft mt-2">{filtered.length} products</p>
      </div>

      <div className="flex gap-10">
        <aside className="hidden lg:block w-56 shrink-0">{FilterPanel}</aside>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-6">
            <button
              className="lg:hidden inline-flex items-center gap-2 text-sm border border-ink/15 rounded-full px-4 py-2"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <SlidersHorizontal className="h-4 w-4" /> Filter
              {activeFilterCount > 0 && (
                <span className="bg-rose text-cream rounded-full text-[10px] h-4 w-4 flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="ml-auto text-sm border border-ink/15 rounded-full px-4 py-2 bg-cream focus:outline-none focus:ring-2 focus:ring-rose"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="rating">Top rated</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <p className="text-sm text-ink-soft py-20 text-center">No products match these filters.</p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-5">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden transition-opacity",
          mobileFiltersOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="absolute inset-0 bg-ink/40" onClick={() => setMobileFiltersOpen(false)} />
        <div
          className={cn(
            "absolute bottom-0 left-0 right-0 bg-cream rounded-t-md p-6 transition-transform duration-300 max-h-[80vh] overflow-y-auto",
            mobileFiltersOpen ? "translate-y-0" : "translate-y-full"
          )}
        >
          <div className="flex items-center justify-between mb-5">
            <span className="font-retail uppercase text-base">Filter</span>
            <button onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters">
              <X className="h-5 w-5" />
            </button>
          </div>
          {FilterPanel}
          <button
            onClick={() => setMobileFiltersOpen(false)}
            className="btn-primary w-full mt-8 py-3 rounded-full text-sm"
          >
            Show {filtered.length} results
          </button>
        </div>
      </div>
    </div>
  );
}
