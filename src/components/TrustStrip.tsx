import Link from "next/link";

const offers = [
  {
    badge: "Ends soon",
    badgeTone: "bg-rose text-cream",
    title: "Free island-wide delivery",
    body: "On every order over Rs. 6,000. No code needed, applied automatically at checkout.",
    cta: "Shop now",
    href: "/shop",
    tile: "bg-blush",
  },
  {
    badge: "Beauty Insider",
    badgeTone: "bg-ink text-cream",
    title: "Pay in 3 with Koko",
    body: "Split your purchase into 3 interest-free payments at checkout. No hassle, no hidden fees.",
    cta: "Learn more",
    href: "/about",
    tile: "bg-cream-deep",
  },
  {
    badge: "New",
    badgeTone: "bg-gold text-ink",
    title: "Midnight Bloom Eau de Parfum",
    body: "Our newest signature scent has landed — warm amber, dark florals, a hint of smoke.",
    cta: "Shop fragrance",
    href: "/shop?category=fragrance",
    tile: "bg-blush",
  },
  {
    badge: "Always",
    badgeTone: "bg-ink text-cream",
    title: "Cruelty-free, no exceptions",
    body: "Every formula we carry is cruelty-free. Here's how we vet every single brand.",
    cta: "Our standards",
    href: "/about",
    tile: "bg-cream-deep",
  },
];

export function TrustStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
      <div className="flex items-end justify-between mb-7">
        <h2 className="font-retail text-xl sm:text-2xl uppercase tracking-tight text-ink">Beauty offers</h2>
        <Link
          href="/shop"
          className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-rose hover:gap-2.5 transition-all"
        >
          View all
        </Link>
      </div>
      <div className="flex gap-4 overflow-x-auto scrollbar-none pb-1">
        {offers.map((o) => (
          <div
            key={o.title}
            className={`relative shrink-0 w-64 sm:w-72 rounded-md ${o.tile} p-5 flex flex-col`}
          >
            <span className={`self-start text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm mb-4 ${o.badgeTone}`}>
              {o.badge}
            </span>
            <h3 className="font-retail text-base uppercase leading-tight text-ink mb-2">{o.title}</h3>
            <p className="text-sm text-ink-soft mb-5 flex-1">{o.body}</p>
            <Link
              href={o.href}
              className="self-start rounded-full bg-ink text-cream text-xs font-bold uppercase tracking-wide px-5 py-2.5 hover:bg-rose transition-colors"
            >
              {o.cta}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
