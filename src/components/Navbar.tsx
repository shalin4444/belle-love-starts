"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { categories } from "@/lib/data";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { count, setIsOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-ink/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between py-4">
          <button
            className="lg:hidden p-2 -ml-2"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link href="/" className="font-display text-xl sm:text-2xl tracking-wide text-ink">
            Belle Love Starts
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-sm">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/shop?category=${c.id}`}
                className="text-ink-soft hover:text-rose transition-colors"
              >
                {c.label}
              </Link>
            ))}
            <Link href="/about" className="text-ink-soft hover:text-rose transition-colors">
              About
            </Link>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button className="p-2 hover:text-rose transition-colors" aria-label="Search">
              <Search className="h-5 w-5" />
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
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-rose text-[10px] leading-4 text-cream text-center">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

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
          <div className="flex items-center justify-between p-5 border-b border-ink/10">
            <span className="font-display text-lg">Menu</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col p-5 gap-4 text-base">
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
