import Link from "next/link";
import { assetPath } from "@/lib/asset-path";

interface Banner {
  eyebrow: string;
  title: string;
  cta: string;
  href: string;
  image: string;
}

function Art({ image, className }: { image: string; className: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={assetPath(`/home/${image}.webp`)} alt="" loading="lazy" className={className} />
  );
}

/** Row of equal-width banners: art on top, copy underneath. */
export function BannerRow({ banners }: { banners: Banner[] }) {
  return (
    <section className="mx-auto max-w-[1280px] px-4 my-8 md:my-12">
      <div className={`grid gap-4 ${banners.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {banners.map((b) => (
          <Link key={b.title} href={b.href} className="group block">
            <div className="overflow-hidden rounded-sm">
              <Art
                image={b.image}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                  banners.length === 3 ? "aspect-[5/4]" : "aspect-[3/2]"
                }`}
              />
            </div>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.18em] text-ink-soft">{b.eyebrow}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-ink">{b.title}</h3>
            <span className="mt-1 inline-block text-sm font-bold underline underline-offset-4">{b.cta}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Full-width split banner. */
export function WideBanner({ eyebrow, title, cta, href, image }: Banner) {
  return (
    <section className="mx-auto max-w-[1280px] px-4 my-8 md:my-12">
      <Link href={href} className="group grid overflow-hidden rounded-sm bg-blush md:grid-cols-[3fr_2fr]">
        <Art image={image} className="h-full w-full object-cover aspect-[12/7]" />
        <div className="flex flex-col items-center justify-center px-6 py-9 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-ink-soft">{eyebrow}</p>
          <h2 className="mt-3 text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-ink">{title}</h2>
          <span className="mt-6 rounded-full bg-ink px-8 py-3 text-sm font-bold text-cream group-hover:bg-rose transition-colors">
            {cta}
          </span>
        </div>
      </Link>
    </section>
  );
}
