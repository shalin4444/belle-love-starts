import Link from "next/link";
import { ProductArt } from "./ProductArt";

const tiles = [
  {
    eyebrow: "Beauty Insider Exclusive",
    title: "Extra 20% Off Sale Items",
    body: "Use code ENJOY20. Plus get free island-wide delivery on every order.",
    cta: "Shop sale",
    href: "/shop",
    bg: "bg-rose",
    text: "text-cream",
    sub: "text-cream/80",
    motif: "lipstick" as const,
    palette: ["#fce7ef", "#ffffff"] as [string, string],
  },
  {
    eyebrow: "New Season Edit",
    title: "The Niacinamide Edit",
    body: "Barrier-loving serums and dew drops for a glow that lasts all day.",
    cta: "Shop skincare",
    href: "/shop?category=skincare",
    bg: "bg-blush",
    text: "text-ink",
    sub: "text-ink-soft",
    motif: "dropper" as const,
    palette: ["#c6115f", "#9c0e4b"] as [string, string],
  },
  {
    eyebrow: "Just Landed",
    title: "Find Your Signature Scent",
    body: "Layer-ready eau de parfums, discovery sets and travel sprays.",
    cta: "Shop fragrance",
    href: "/shop?category=fragrance",
    bg: "bg-ink",
    text: "text-cream",
    sub: "text-cream/70",
    motif: "spray" as const,
    palette: ["#e0a52c", "#f6e4bb"] as [string, string],
  },
];

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {tiles.map((t) => (
          <Link
            key={t.title}
            href={t.href}
            className={`group relative overflow-hidden rounded-md ${t.bg} min-h-[320px] sm:min-h-[380px] flex flex-col justify-between p-6`}
          >
            <div className="flex justify-center pt-2">
              <ProductArt
                motif={t.motif}
                palette={t.palette}
                className="h-28 w-24 transition-transform duration-500 group-hover:-translate-y-1"
              />
            </div>
            <div>
              <span className={`block text-[11px] font-bold uppercase tracking-[0.15em] mb-2 ${t.sub}`}>
                {t.eyebrow}
              </span>
              <h2 className={`font-retail text-xl sm:text-2xl uppercase leading-tight mb-2 ${t.text}`}>
                {t.title}
              </h2>
              <p className={`text-sm mb-4 max-w-[26ch] ${t.sub}`}>{t.body}</p>
              <span className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide ${t.text} group-hover:gap-2.5 transition-all`}>
                {t.cta} <span aria-hidden>›</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
