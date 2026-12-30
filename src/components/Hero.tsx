import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="texture-veil relative overflow-hidden bg-cream-deep">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36 relative">
        <div className="max-w-2xl">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-rose font-medium mb-5">
            New season edit
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-ink">
            Beauty, made with
            <br />
            <span className="text-rose">intention.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-ink-soft max-w-md">
            Skincare, makeup and fragrance formulated for everyday ritual — never a compromise
            between clean and effective.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium"
            >
              Shop the edit <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="btn-outline inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium"
            >
              Our story
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative floating orbs */}
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-rose/10 blur-3xl" />
      <div className="pointer-events-none absolute right-40 bottom-0 h-56 w-56 rounded-full bg-gold/20 blur-3xl" />
    </section>
  );
}
