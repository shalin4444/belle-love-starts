"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, Menu, Search, ShoppingBag, Sparkles, Truck, CalendarClock, User, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { categories } from "@/lib/data";
import { cn } from "@/lib/cn";

const utilityLinks = [
  { href: "/about", icon: Sparkles, label: "Beauty Advice", sub: "AI Skin Quiz" },
  { href: "/shipping", icon: Truck, label: "Delivery Info", sub: "Island-wide" },
  { href: "/contact", icon: CalendarClock, label: "Help & Returns", sub: "We're here for you" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { count, setIsOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-cream">
      {/* Row 1: logo, search, utility */}
      <div className="border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center gap-4 sm:gap-8">
            <button
              className="lg:hidden p-2 -ml-2"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link href="/" className="font-retail text-lg sm:text-xl uppercase tracking-[0.15em] text-ink shrink-0">
              Belle Love Starts
            </Link>

            <div className="hidden md:flex items-center w-full max-w-sm">
              <div className="flex items-center w-full gap-2 rounded-full border border-line bg-cream-deep px-4 py-2">
                <Search className="h-4 w-4 text-ink-soft shrink-0" />
                <input
                  type="search"
                  placeholder="Search products, brands..."
                  className="w-full bg-transparent text-sm placeholder:text-ink-soft focus:outline-none"
                  aria-label="Search"
                />
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-6 ml-auto">
              {utilityLinks.map(({ href, icon: Icon, label, sub }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-2 shrink-0 group"
                >
                  <Icon className="h-5 w-5 text-ink group-hover:text-rose transition-colors" />
                  <span className="leading-tight">
                    <span className="block text-[12px] font-bold text-ink">{label}</span>
                    <span className="block text-[11px] text-ink-soft">{sub}</span>
                  </span>
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-0.5 sm:gap-1 ml-auto lg:ml-6">
              <button className="p-2 hover:text-rose transition-colors md:hidden" aria-label="Search">
                <Search className="h-5 w-5" />
              </button>
              <button className="p-2 hover:text-rose transition-colors hidden sm:inline-flex" aria-label="Loves">
                <Heart className="h-5 w-5" />
              </button>
              <Link href="/account" className="p-2 hover:text-rose transition-colors hidden sm:inline-flex" aria-label="Account">
                <User className="h-5 w-5" />
              </Link>
              <button
                className="relative p-2 hover:text-rose transition-colors"
                aria-label="Open cart"
                onClick={() => setIsOpen(true)}
              >
                <ShoppingBag className="h-5 w-5" />
                {count > 0 && (
                  <span className="absolute top-0.5 right-0.5 h-4 w-4 rounded-full bg-rose text-[10px] font-semibold leading-4 text-cream text-center">
                    {count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: category nav, black bar */}
      <nav className="hidden lg:block bg-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-7 h-11 text-[13px] font-semibold uppercase tracking-wide overflow-x-auto scrollbar-none">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/shop?category=${c.id}`}
                className="text-cream/90 hover:text-rose transition-colors shrink-0"
              >
                {c.label}
              </Link>
            ))}
            <Link href="/shop" className="text-rose shrink-0">
              Sale &amp; Offers
            </Link>
            <Link href="/about" className="text-cream/90 hover:text-rose transition-colors shrink-0">
              About
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden transition-opacity",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} />
        <div
          className={cn(
            "absolute left-0 top-0 h-full w-80 max-w-[85%] bg-cream shadow-xl transition-transform",
            open ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex items-center justify-between p-5 border-b border-line">
            <span className="font-retail uppercase text-base">Menu</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col p-5 gap-4 text-sm font-semibold uppercase tracking-wide">
            {categories.map((c) => (
              <Link key={c.id} href={`/shop?category=${c.id}`} onClick={() => setOpen(false)}>
                {c.label}
              </Link>
            ))}
            <Link href="/about" onClick={() => setOpen(false)}>
              About
            </Link>
            <Link href="/account" onClick={() => setOpen(false)}>
              Account
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
