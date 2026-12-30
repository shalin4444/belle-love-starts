"use client";

import Form from "next/form";
import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { Search, Star, Clock, TrendingUp } from "lucide-react";
import { brands, categories, formatLkr, products } from "@/lib/data";
import { matchesQuery } from "@/lib/search";
import { assetPath } from "@/lib/asset-path";
import { Product } from "@/lib/types";
import { cn } from "@/lib/cn";

const RECENT_KEY = "bls-recent-searches";
const popularBrands = [...brands].sort((a, b) => b.count - a.count).slice(0, 5);

interface Option {
  key: string;
  label: string;
  href: string;
  icon?: "search" | "recent" | "popular";
  product?: Product;
  /** Text to remember as a recent search when this option is picked. */
  remember?: string;
}

interface Section {
  heading?: string;
  options: Option[];
}

function readRecent(): string[] {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(RECENT_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRecent(list: string[]) {
  try {
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(list));
  } catch {
    // storage may be unavailable; recent searches are optional
  }
}

const searchHref = (q: string) => `/shop?q=${encodeURIComponent(q)}`;

function buildSections(query: string, recent: string[]): Section[] {
  if (!query) {
    return [
      {
        heading: "Recent searches",
        options: recent.map((q) => ({ key: `r-${q}`, label: q, href: searchHref(q), icon: "recent" as const })),
      },
      {
        heading: "Popular brands",
        options: popularBrands.map((b) => ({
          key: `b-${b.slug}`,
          label: b.name,
          href: `/shop?brand=${b.slug}`,
          icon: "popular" as const,
        })),
      },
      {
        heading: "Categories",
        options: categories.map((c) => ({ key: `c-${c.id}`, label: c.label, href: `/shop?category=${c.id}` })),
      },
    ].filter((s) => s.options.length > 0);
  }

  const needle = query.toLowerCase();
  const matches = products
    .filter((p) => matchesQuery(p, query))
    .sort((a, b) => Number(b.inStock) - Number(a.inStock));

  return [
    {
      options: [
        { key: "all", label: `Search for “${query}”`, href: searchHref(query), icon: "search" as const, remember: query },
      ],
    },
    {
      heading: "Categories",
      options: categories
        .filter((c) => c.label.toLowerCase().includes(needle))
        .map((c) => ({ key: `c-${c.id}`, label: c.label, href: `/shop?category=${c.id}` })),
    },
    {
      heading: "Brands",
      options: brands
        .filter((b) => b.name.toLowerCase().includes(needle))
        .slice(0, 4)
        .map((b) => ({ key: `b-${b.slug}`, label: b.name, href: `/shop?brand=${b.slug}` })),
    },
    {
      heading: "Products",
      options: matches.slice(0, 5).map((p) => ({
        key: p.id,
        label: p.name,
        href: `/product/${p.slug}`,
        product: p,
        remember: query,
      })),
    },
  ].filter((s) => s.options.length > 0);
}

const icons = { search: Search, recent: Clock, popular: TrendingUp };

export function SearchBox({ className }: { className?: string }) {
  const router = useRouter();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [recent, setRecent] = useState<string[]>([]);

  const query = value.trim();
  const sections = open ? buildSections(query, recent) : [];
  const options = sections.flatMap((s) => s.options);
  const activeOption = options[active];

  const remember = (q: string) => {
    const next = [q, ...readRecent().filter((r) => r !== q)].slice(0, 5);
    writeRecent(next);
    setRecent(next);
  };

  const dismiss = () => {
    setOpen(false);
    setActive(-1);
    inputRef.current?.blur();
  };

  const choose = (option: Option) => {
    if (option.remember) remember(option.remember);
    dismiss();
    router.push(option.href);
  };

  const show = () => {
    setRecent(readRecent());
    setOpen(true);
  };

  return (
    <div
      className={cn("relative", className)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <Form
        action="/shop"
        onSubmit={(e) => {
          if (!query) return e.preventDefault();
          remember(query);
          dismiss();
        }}
        className="flex h-11 items-center gap-2 rounded-full bg-cream-deep px-4 focus-within:bg-cream focus-within:ring-1 focus-within:ring-ink"
      >
        <Search className="h-4 w-4 shrink-0 text-ink" />
        <input
          ref={inputRef}
          type="search"
          name="q"
          value={value}
          placeholder="Search"
          autoComplete="off"
          role="combobox"
          aria-label="Search products and brands"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={activeOption ? `${listId}-${activeOption.key}` : undefined}
          onFocus={show}
          onClick={show}
          onChange={(e) => {
            setValue(e.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              // Stops the browser clearing the field, which would reopen the list.
              e.preventDefault();
              return dismiss();
            }
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              if (!open) return show();
              const step = e.key === "ArrowDown" ? 1 : -1;
              // -1 means "back in the text field", so cycle through length + 1 positions.
              setActive((a) => ((a + 1 + step + options.length + 1) % (options.length + 1)) - 1);
            }
            if (e.key === "Enter" && activeOption) {
              e.preventDefault();
              choose(activeOption);
            }
          }}
          className="w-full bg-transparent text-sm placeholder:text-ink-soft focus:outline-none"
        />
      </Form>

      {open && (
        <div
          id={listId}
          role="listbox"
          aria-label="Search suggestions"
          // Keep focus in the input while clicking or scrolling the list.
          onMouseDown={(e) => e.preventDefault()}
          className="absolute left-0 right-0 top-full z-50 mt-1 max-h-[70vh] overflow-y-auto rounded-md border border-line bg-cream py-2 shadow-lg"
        >
          {sections.map((section, i) => (
            <div key={section.heading ?? i} role="group" aria-label={section.heading}>
              {section.heading && (
                <div className="flex items-center justify-between px-4 pb-1 pt-3 text-sm text-ink-soft">
                  <span>{section.heading}</span>
                  {section.heading === "Recent searches" && (
                    <button
                      type="button"
                      className="text-link hover:underline"
                      onClick={() => {
                        writeRecent([]);
                        setRecent([]);
                      }}
                    >
                      Clear
                    </button>
                  )}
                </div>
              )}
              {section.options.map((option) => {
                const Icon = option.icon && icons[option.icon];
                const p = option.product;
                return (
                  <div
                    key={option.key}
                    id={`${listId}-${option.key}`}
                    role="option"
                    aria-selected={option === activeOption}
                    onClick={() => choose(option)}
                    onMouseEnter={() => setActive(options.indexOf(option))}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 px-4 py-2 text-sm leading-tight",
                      option === activeOption && "bg-cream-deep"
                    )}
                  >
                    {Icon && <Icon className="h-4 w-4 shrink-0" />}
                    {p ? (
                      <>
                        {p.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={assetPath(p.image)} alt="" className="h-12 w-12 shrink-0 object-cover" />
                        )}
                        <span className="min-w-0 flex-1">
                          <b className="block truncate">{p.brand}</b>
                          <span className="block truncate">{p.name}</span>
                          <span className="mt-1 flex items-center gap-1 text-xs text-ink-soft">
                            {p.reviewCount > 0 && (
                              <>
                                <Star className="h-3 w-3 fill-ink text-ink" />
                                <b className="text-ink">{p.rating}</b>({p.reviewCount})
                              </>
                            )}
                            <span className="ml-auto text-ink">{formatLkr(p.priceLkr)}</span>
                          </span>
                        </span>
                      </>
                    ) : (
                      <span className="truncate">{option.label}</span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
