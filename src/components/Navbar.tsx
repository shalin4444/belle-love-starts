"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { CircleHelp, Heart, ChevronLeft, ChevronRight, Menu, ShoppingBag, Truck, User, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useSession } from "next-auth/react";
import { categories, products } from "@/lib/data";
import { useLoves } from "@/lib/loves";
import { SearchBox } from "./SearchBox";
import { cn } from "@/lib/cn";

interface NavLink {
  href: string;
  label: string;
  menu?: { heading: string; links: { href: string; label: string }[] }[];
}

function topBrands(list: typeof products, limit: number) {
  const counts = new Map<string, { slug: string; name: string; count: number }>();
  for (const p of list) {
    const entry = counts.get(p.brandSlug) ?? { slug: p.brandSlug, name: p.brand, count: 0 };
    entry.count += 1;
    counts.set(p.brandSlug, entry);
  }
  return [...counts.values()].sort((a, b) => b.count - a.count).slice(0, limit);
}

const categoryLinks: NavLink[] = categories.map((c) => {
  const items = products.filter((p) => p.category === c.id);
  const href = `/shop?category=${c.id}`;
  const shop = [{ href, label: `All ${c.label}` }];
  if (items.some((p) => p.isNew)) shop.push({ href: `${href}&new=1`, label: "New arrivals" });
  if (items.some((p) => p.compareAtLkr && p.compareAtLkr > p.priceLkr)) {
    shop.push({ href: `${href}&sale=1`, label: "On sale" });
  }
  return {
    href,
    label: c.label,
    menu: [
      { heading: c.blurb, links: shop },
      {
        heading: "Top brands",
        links: topBrands(items, 10).map((b) => ({ href: `${href}&brand=${b.slug}`, label: b.name })),
      },
    ],
  };
});

const navLinks: NavLink[] = [
  { href: "/shop?new=1", label: "New" },
  {
    href: "/brands",
    label: "Brands",
    menu: [
      { heading: "Browse", links: [{ href: "/brands", label: "All brands A–Z" }] },
      {
        heading: "Top brands",
        links: topBrands(products, 24).map((b) => ({ href: `/shop?brand=${b.slug}`, label: b.name })),
      },
    ],
  },
  ...categoryLinks,
  { href: "/shop?sale=1", label: "Sale & Offers" },
];

function CategoryNav() {
  const [active, setActive] = useState<string | null>(null);
  const close = () => setActive(null);

  return (
    <nav
      className="relative hidden lg:block bg-ink"
      onMouseLeave={close}
      onKeyDown={(e) => e.key === "Escape" && close()}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && close()}
    >
      <ul className="mx-auto flex h-10 max-w-[1280px] items-center justify-between px-4 text-sm text-cream">
        {navLinks.map((l) => (
          <li
            key={l.label}
            className="h-full"
            onMouseEnter={() => setActive(l.label)}
            onFocus={() => setActive(l.label)}
          >
            <Link
              href={l.href}
              onClick={close}
              aria-expanded={l.menu ? active === l.label : undefined}
              className={cn(
                "h-full flex items-center border-b-2",
                active === l.label ? "border-cream" : "border-transparent"
              )}
            >
              {l.label}
            </Link>

            {l.menu && active === l.label && (
              <div className="absolute inset-x-0 top-full border-b border-line bg-cream text-ink shadow-lg">
                <div className="mx-auto flex max-w-[1280px] gap-16 px-4 py-6">
                  {l.menu.map((col) => (
                    <div key={col.heading}>
                      <p className="mb-3 font-bold">{col.heading}</p>
                      <ul className={cn(col.links.length > 8 && "grid grid-flow-col grid-rows-6 gap-x-12")}>
                        {col.links.map((item) => (
                          <li key={item.href}>
                            <Link href={item.href} onClick={close} className="block py-1 hover:underline">
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

const secondaryLinks = [
  { href: "/account", label: "Sign In" },
  { href: "/loves", label: "Loves" },
  { href: "/shipping", label: "Delivery" },
  { href: "/contact", label: "Help" },
  { href: "/about", label: "About" },
];

/** Drawer for small screens: top-level list, each menu opening its own panel. */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [section, setSection] = useState<string | null>(null);
  const current = navLinks.find((l) => l.label === section);

  const close = useCallback(() => {
    setSection(null);
    onClose();
  }, [onClose]);

  // While open: hold the page still and let Escape close the drawer.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  const row = "flex min-h-12 w-full items-center justify-between border-b border-line px-4 py-3 text-left text-sm";

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 lg:hidden transition-[opacity,visibility]",
        open ? "visible opacity-100" : "invisible opacity-0"
      )}
    >
      <div className="absolute inset-0 bg-ink/40" onClick={close} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn(
          "absolute left-0 top-0 flex h-full w-80 max-w-[85%] flex-col bg-cream shadow-xl transition-transform",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center border-b border-line px-2 py-3">
          {current ? (
            <button type="button" onClick={() => setSection(null)} aria-label="Back to menu" className="p-2">
              <ChevronLeft className="h-5 w-5" />
            </button>
          ) : (
            <span />
          )}
          <span className="text-center font-bold">{current?.label ?? "Shop"}</span>
          <button type="button" onClick={close} aria-label="Close menu" className="p-2">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overscroll-contain pb-8">
          {current?.menu ? (
            <>
              {current.label === "Brands" && (
                <Link href={current.href} onClick={close} className={cn(row, "font-bold")}>
                  All products
                </Link>
              )}
              {current.menu.map((col) => (
                <div key={col.heading}>
                  <p className="bg-cream-deep px-4 py-2 text-xs font-bold text-ink-soft">{col.heading}</p>
                  {col.links.map((item) => (
                    <Link key={item.href} href={item.href} onClick={close} className={row}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              ))}
            </>
          ) : (
            <>
              {navLinks.map((l) =>
                l.menu ? (
                  <button key={l.label} type="button" onClick={() => setSection(l.label)} className={cn(row, "font-bold")}>
                    {l.label}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <Link key={l.label} href={l.href} onClick={close} className={cn(row, "font-bold")}>
                    {l.label}
                  </Link>
                )
              )}
              <div className="mt-2 bg-cream-deep py-1">
                {secondaryLinks.map((l) => (
                  <Link key={l.href} href={l.href} onClick={close} className="block px-4 py-3 text-sm">
                    {l.label}
                  </Link>
                ))}
              </div>
            </>
          )}
        </nav>
      </div>
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { count, setIsOpen } = useCart();
  const { ids: loves } = useLoves();
  const { data: session } = useSession();
  const firstName = session?.user?.name?.split(" ")[0];

  return (
    <>
      <header className="sticky top-0 z-40 bg-cream">
        <div className="mx-auto max-w-[1280px] px-4">
          <div className="flex h-[72px] items-center gap-3 lg:gap-6">
            <button className="lg:hidden p-2 -ml-2" aria-label="Open menu" onClick={() => setOpen(true)}>
              <Menu className="h-6 w-6" />
            </button>

            <Link href="/" className="shrink-0 text-[13px] sm:text-2xl font-bold uppercase tracking-[0.1em] sm:tracking-[0.2em] text-ink">
              Belle Love Starts
            </Link>

            <SearchBox className="hidden md:block flex-1" />

            <div className="ml-auto flex items-center gap-1 lg:gap-4">
              <Link href="/shipping" className="hidden xl:flex items-center gap-2 text-xs">
                <Truck className="h-5 w-5" /> Delivery
              </Link>
              <Link href="/contact" className="hidden xl:flex items-center gap-2 text-xs">
                <CircleHelp className="h-5 w-5" /> Help
              </Link>
              <Link href="/account" className="flex items-center gap-2 p-2 text-xs">
                <User className="h-6 w-6" />
                <span className="hidden lg:inline leading-tight">
                  <b className="block max-w-28 truncate">{session ? `Hi, ${firstName ?? "there"}` : "Sign In"}</b>
                  {session ? "My account" : "for your account"}
                </span>
              </Link>
              <Link href="/loves" className="relative hidden sm:inline-flex p-2" aria-label="Loves">
                <Heart className="h-6 w-6" />
                {loves.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 h-4 w-4 rounded-full bg-rose text-[10px] font-semibold leading-4 text-cream text-center">
                    {loves.length}
                  </span>
                )}
              </Link>
              <button className="relative p-2" aria-label="Open cart" onClick={() => setIsOpen(true)}>
                <ShoppingBag className="h-6 w-6" />
                {count > 0 && (
                  <span className="absolute top-0.5 right-0.5 h-4 w-4 rounded-full bg-rose text-[10px] font-semibold leading-4 text-cream text-center">
                    {count}
                  </span>
                )}
              </button>
            </div>
          </div>
          <SearchBox className="md:hidden mb-3" />
        </div>

        <CategoryNav />
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
