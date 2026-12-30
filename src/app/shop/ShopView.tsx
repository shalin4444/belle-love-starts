"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { products, categories, brands } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { matchesQuery } from "@/lib/search";
import { cn } from "@/lib/cn";

const TOP_BRANDS_SHOWN = 10;
const PAGE_SIZE = 24;

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "new", label: "New arrivals" },
  { id: "price-asc", label: "Price: Low to high" },
  { id: "price-desc", label: "Price: High to low" },
  { id: "name", label: "Name: A to Z" },
];

const PRICES = [
  { id: "under-5000", label: "Under Rs. 5,000", test: (p: number) => p < 5000 },
  { id: "5000-8000", label: "Rs. 5,000 – 8,000", test: (p: number) => p >= 5000 && p <= 8000 },
  { id: "over-8000", label: "Over Rs. 8,000", test: (p: number) => p > 8000 },
];

const listParam = (params: URLSearchParams, key: string) => params.get(key)?.split(",").filter(Boolean) ?? [];
const toggled = (list: string[], value: string) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
const checkbox = "h-4 w-4 shrink-0 accent-ink";
const heading = "text-sm font-bold text-ink mb-3";

// Every filter lives in the URL, so Back returns to the same results.
export function ShopView() {
  const params = useSearchParams();

  const activeCategories = listParam(params, "category");
  const activeBrands = listParam(params, "brand");
  const activePrices = listParam(params, "price");
  const query = params.get("q")?.trim().toLowerCase() ?? "";
  const saleOnly = params.get("sale") === "1";
  const newOnly = params.get("new") === "1";
  const inStockOnly = params.get("stock") === "1";
  const sort = params.get("sort") ?? "featured";
  const shown = Math.max(PAGE_SIZE, Number(params.get("show")) || PAGE_SIZE);

  const [showAllBrands, setShowAllBrands] = useState(false);
  const [brandSearch, setBrandSearch] = useState("");
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = sheetOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sheetOpen]);

  function update(changes: Record<string, string>, keepPage = false) {
    const next = new URLSearchParams(params.toString());
    if (!keepPage) next.delete("show");
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const search = next.toString();
    window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
  }

  const key = params.toString();
  const filtered = useMemo(() => {
    const current = new URLSearchParams(key);
    const inCategory = listParam(current, "category");
    const inBrand = listParam(current, "brand");
    const inPrice = listParam(current, "price");
    const list = products.filter(
      (p) =>
        (!inCategory.length || inCategory.includes(p.category)) &&
        (!inBrand.length || inBrand.includes(p.brandSlug)) &&
        (!inPrice.length || PRICES.some((r) => inPrice.includes(r.id) && r.test(p.priceLkr))) &&
        (!inStockOnly || p.inStock) &&
        (!query || matchesQuery(p, query)) &&
        (!saleOnly || Boolean(p.compareAtLkr && p.compareAtLkr > p.priceLkr)) &&
        (!newOnly || p.isNew),
    );
    // Sold-out products always go last unless the shopper sorts by something else.
    switch (sort) {
      case "price-asc":
        return list.sort((a, b) => a.priceLkr - b.priceLkr);
      case "price-desc":
        return list.sort((a, b) => b.priceLkr - a.priceLkr);
      case "name":
        return list.sort((a, b) => a.name.localeCompare(b.name));
      case "new":
        return list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || Number(b.inStock) - Number(a.inStock));
      default:
        return list.sort((a, b) => Number(b.inStock) - Number(a.inStock));
    }
  }, [key, inStockOnly, query, saleOnly, newOnly, sort]);

  const chips = [
    ...activeCategories.map((id) => ({
      label: categories.find((c) => c.id === id)?.label ?? id,
      remove: () => update({ category: toggled(activeCategories, id).join(",") }),
    })),
    ...activeBrands.map((slug) => ({
      label: brands.find((b) => b.slug === slug)?.name ?? slug,
      remove: () => update({ brand: toggled(activeBrands, slug).join(",") }),
    })),
    ...activePrices.map((id) => ({
      label: PRICES.find((p) => p.id === id)?.label ?? id,
      remove: () => update({ price: toggled(activePrices, id).join(",") }),
    })),
    ...(saleOnly ? [{ label: "On sale", remove: () => update({ sale: "" }) }] : []),
    ...(newOnly ? [{ label: "New", remove: () => update({ new: "" }) }] : []),
    ...(inStockOnly ? [{ label: "In stock", remove: () => update({ stock: "" }) }] : []),
  ];
  const clearAll = () => update({ category: "", brand: "", price: "", sale: "", new: "", stock: "" });

  const title = query
    ? `Results for “${query}”`
    : activeBrands.length === 1 && !activeCategories.length
      ? (brands.find((b) => b.slug === activeBrands[0])?.name ?? "Shop all")
      : activeCategories.length === 1
        ? (categories.find((c) => c.id === activeCategories[0])?.label ?? "Shop all")
        : saleOnly
          ? "Sale & offers"
          : newOnly
            ? "New arrivals"
            : "Shop all";

  const matchingBrands = brandSearch
    ? brands.filter((b) => b.name.toLowerCase().includes(brandSearch.toLowerCase()))
    : showAllBrands
      ? brands
      : brands.filter((b, i) => i < TOP_BRANDS_SHOWN || activeBrands.includes(b.slug));

  const filterPanel = (
    <div className="divide-y divide-line [&>div]:py-5 [&>div:first-child]:pt-0">
      <div>
        <p className={heading}>Category</p>
        <div className="space-y-2.5">
          {categories.map((c) => (
            <label key={c.id} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                className={checkbox}
                checked={activeCategories.includes(c.id)}
                onChange={() => update({ category: toggled(activeCategories, c.id).join(",") })}
              />
              {c.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className={heading}>Brand</p>
        <input
          type="search"
          value={brandSearch}
          onChange={(e) => setBrandSearch(e.target.value)}
          placeholder="Search brands"
          aria-label="Search brands"
          className="input mb-3 !py-2"
        />
        <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
          {matchingBrands.map((b) => (
            <label key={b.slug} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                className={checkbox}
                checked={activeBrands.includes(b.slug)}
                onChange={() => update({ brand: toggled(activeBrands, b.slug).join(",") })}
              />
              <span className="flex-1">{b.name}</span>
              <span className="text-xs text-ink-soft">{b.count}</span>
            </label>
          ))}
          {matchingBrands.length === 0 && <p className="text-sm text-ink-soft">No brand by that name.</p>}
        </div>
        {!brandSearch && (
          <button onClick={() => setShowAllBrands((v) => !v)} className="mt-3 text-sm font-bold underline">
            {showAllBrands ? "Show fewer brands" : `Show all ${brands.length} brands`}
          </button>
        )}
      </div>

      <div>
        <p className={heading}>Price</p>
        <div className="space-y-2.5">
          {PRICES.map((r) => (
            <label key={r.id} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <input
                type="checkbox"
                className={checkbox}
                checked={activePrices.includes(r.id)}
                onChange={() => update({ price: toggled(activePrices, r.id).join(",") })}
              />
              {r.label}
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        <label className="flex items-center gap-2.5 text-sm cursor-pointer">
          <input type="checkbox" className={checkbox} checked={inStockOnly} onChange={() => update({ stock: inStockOnly ? "" : "1" })} />
          In stock only
        </label>
        <label className="flex items-center gap-2.5 text-sm cursor-pointer">
          <input type="checkbox" className={checkbox} checked={saleOnly} onChange={() => update({ sale: saleOnly ? "" : "1" })} />
          On sale
        </label>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:py-10">
      <div className="mb-6">
        <h1 className="font-retail text-2xl sm:text-3xl uppercase tracking-tight text-ink">{title}</h1>
        <p className="text-sm text-ink-soft mt-2" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "product" : "products"}
        </p>
      </div>

      <div className="flex gap-10">
        <aside className="hidden lg:block w-56 shrink-0">{filterPanel}</aside>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-3 mb-4">
            <button
              className="lg:hidden inline-flex items-center gap-2 text-sm border border-ink/15 rounded-full px-4 py-2"
              onClick={() => setSheetOpen(true)}
            >
              <SlidersHorizontal className="h-4 w-4" /> Filter
              {chips.length > 0 && (
                <span className="bg-ink text-cream rounded-full text-[10px] h-4 w-4 flex items-center justify-center">
                  {chips.length}
                </span>
              )}
            </button>
            <label className="ml-auto flex items-center gap-2 text-sm">
              <span className="hidden sm:inline text-ink-soft">Sort by</span>
              <select
                value={sort}
                onChange={(e) => update({ sort: e.target.value === "featured" ? "" : e.target.value })}
                aria-label="Sort by"
                className="border border-ink/15 rounded-sm px-3 py-2 bg-cream"
              >
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {chips.length > 0 && (
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {chips.map((chip) => (
                <button
                  key={chip.label}
                  onClick={chip.remove}
                  aria-label={`Remove filter ${chip.label}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink px-3 py-1.5 text-xs font-bold"
                >
                  {chip.label} <X className="h-3 w-3" />
                </button>
              ))}
              <button onClick={clearAll} className="px-2 text-xs underline">
                Clear all
              </button>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-sm text-ink-soft">No products match.</p>
              <a href="/shop" className="btn-primary mt-5 inline-block rounded-full px-6 py-2.5 text-sm font-bold">
                Shop all products
              </a>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10">
                {filtered.slice(0, shown).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
              {filtered.length > shown && (
                <div className="mt-10 text-center">
                  <p className="text-sm text-ink-soft">
                    Showing {shown} of {filtered.length}
                  </p>
                  <button
                    onClick={() => update({ show: String(shown + PAGE_SIZE) }, true)}
                    className="btn-outline mt-3 rounded-full px-10 py-3 text-sm font-bold"
                  >
                    Show more products
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      <div
        inert={!sheetOpen}
        className={cn(
          "fixed inset-0 z-50 lg:hidden transition-opacity",
          sheetOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="absolute inset-0 bg-ink/40" onClick={() => setSheetOpen(false)} />
        <div
          role="dialog"
          aria-label="Filters"
          className={cn(
            "absolute bottom-0 left-0 right-0 flex max-h-[85vh] flex-col rounded-t-lg bg-cream transition-transform duration-300",
            sheetOpen ? "translate-y-0" : "translate-y-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <button onClick={clearAll} className="text-sm underline">
              Clear all
            </button>
            <b>Filter</b>
            <button onClick={() => setSheetOpen(false)} aria-label="Close filters">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="overflow-y-auto p-5">{filterPanel}</div>
          <div className="border-t border-line p-4">
            <button onClick={() => setSheetOpen(false)} className="btn-primary w-full rounded-full py-3 text-sm font-bold">
              Show {filtered.length} results
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
