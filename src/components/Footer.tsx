import Link from "next/link";
import { categories } from "@/lib/data";
import { Camera, Globe2, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink text-cream mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <div className="font-retail text-lg uppercase tracking-tight mb-3">Belle Love Starts</div>
            <p className="text-sm text-cream/70 max-w-xs">
              Thoughtfully made beauty essentials, for skin, self and everyday ritual.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="#" aria-label="Instagram" className="p-2 border border-cream/20 rounded-full hover:border-gold hover:text-gold transition-colors">
                <Camera className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Facebook" className="p-2 border border-cream/20 rounded-full hover:border-gold hover:text-gold transition-colors">
                <Globe2 className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Email" className="p-2 border border-cream/20 rounded-full hover:border-gold hover:text-gold transition-colors">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <div className="text-sm font-medium mb-4 text-gold-soft">Shop</div>
            <ul className="space-y-2 text-sm text-cream/70">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={`/shop?category=${c.id}`} className="hover:text-cream transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-sm font-medium mb-4 text-gold-soft">Support</div>
            <ul className="space-y-2 text-sm text-cream/70">
              <li><Link href="/contact" className="hover:text-cream transition-colors">Contact us</Link></li>
              <li><Link href="/shipping" className="hover:text-cream transition-colors">Shipping & returns</Link></li>
              <li><Link href="/account" className="hover:text-cream transition-colors">Track an order</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-medium mb-4 text-gold-soft">Company</div>
            <ul className="space-y-2 text-sm text-cream/70">
              <li><Link href="/about" className="hover:text-cream transition-colors">Our story</Link></li>
              <li><Link href="/contact" className="hover:text-cream transition-colors">Get in touch</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/10 flex flex-col sm:flex-row justify-between gap-2 text-xs text-cream/50">
          <span>&copy; 2026 Belle Love Starts. All rights reserved.</span>
          <span>Colombo, Sri Lanka</span>
        </div>
      </div>
    </footer>
  );
}
