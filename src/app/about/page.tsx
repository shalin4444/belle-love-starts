import { assetPath } from "@/lib/asset-path";

export const metadata = { title: "Our Story | Belle Love Starts" };

export default function AboutPage() {
  return (
    <div>
      <section className="texture-veil bg-cream-deep">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-rose font-bold">Our story</span>
          <h1 className="font-retail text-3xl sm:text-5xl uppercase mt-4 leading-tight">
            Beauty should feel like
            <br />a small, daily kindness to yourself.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-6 text-ink-soft leading-relaxed">
        <p>
          Belle Love Starts began with a simple frustration: finding beauty products that were
          genuinely gentle, honestly priced, and made with ingredients you could actually pronounce.
          What started as a small personal project has grown into a considered edit of skincare,
          makeup, fragrance and more, each piece chosen for what it does, not just how it looks on a
          shelf.
        </p>
        <p>
          Every formula is cruelty-free, and we work with a small number of partners we trust rather
          than chasing every new trend. We&apos;d rather sell you five things you&apos;ll finish the
          bottle of than fifty you won&apos;t.
        </p>
        <p>
          We&apos;re based in Sri Lanka and ship island-wide, with local payment options built in from
          day one, because beautiful products should be easy to get, too.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 grid sm:grid-cols-3 gap-6">
        {[
          { image: "/products/medik8-c-tetra-radiance-serum.webp", title: "Considered formulas", text: "Fewer ingredients, chosen on purpose." },
          { image: "/products/sudocrem-antiseptic-healing-cream.webp", title: "Honest pricing", text: "No inflated discounts, ever." },
          { image: "/products/victorias-secret-passion-flowers-mist-250ml.webp", title: "Made to last", text: "Full-size products you&apos;ll actually finish." },
        ].map((v) => (
          <div key={v.title} className="rounded-md bg-cream-deep p-7">
            <div className="h-20 w-16 mb-4 rounded-md overflow-hidden bg-cream">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={assetPath(v.image)} alt={v.title} className="h-full w-full object-cover" />
            </div>
            <h3 className="font-retail uppercase text-base tracking-tight">{v.title}</h3>
            <p className="text-sm text-ink-soft mt-1.5">{v.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
