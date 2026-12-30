import type { Metadata } from "next";
import Link from "next/link";
import { brands, products } from "@/lib/data";
import { STORE } from "@/lib/store";
import { SocialIcons } from "@/components/SocialIcons";

export const metadata: Metadata = { title: "About us | Belle Love Starts" };

// Customer messages published on the About page of bellelovestarts.com.
const testimonials = [
  {
    name: "Dilma",
    text: "Quick professional and friendly service, authentic products as always. Most beautiful thing they did is leaving a little complimentary product in my package. During such a financial crisis, they did that. Thank you for sharing that love ❤",
  },
  { name: "Rangika", text: "Best authentic products. Fast delivery. Friendly customer service." },
];

export default function AboutPage() {
  const facts = [
    { value: `${products.length}+`, label: "Products" },
    { value: `${brands.length}`, label: "Brands" },
    { value: "24/7", label: "Customer support" },
    { value: "Island-wide", label: "Delivery" },
  ];

  return (
    <div>
      <div className="bg-blush">
        <div className="mx-auto max-w-[1280px] px-4 py-14 text-center sm:py-20">
          <h1 className="font-retail text-3xl sm:text-4xl uppercase tracking-tight">Welcome to Belle</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base">
            Skincare, haircare, makeup, fragrance and wellness from the brands you know, delivered across Sri Lanka from
            Colombo.
          </p>
          <Link href="/shop" className="btn-primary mt-6 inline-block rounded-full px-8 py-3 text-sm font-bold">
            Shop now
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-4">
        <dl className="grid grid-cols-2 gap-4 py-10 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-center rounded-sm border border-line p-5 text-center">
              <dt className="mt-1 text-xs text-ink-soft">{f.label}</dt>
              <dd className="font-retail whitespace-nowrap text-xl sm:text-2xl">{f.value}</dd>
            </div>
          ))}
        </dl>

        <section className="pb-10">
          <h2 className="mb-4 text-xl font-bold">What our customers say</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {testimonials.map((t) => (
              <li key={t.name}>
                <figure className="h-full rounded-sm bg-cream-deep p-6">
                  <blockquote className="text-sm leading-relaxed">“{t.text}”</blockquote>
                  <figcaption className="mt-3 text-sm font-bold">{t.name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-line py-10 text-center">
          <h2 className="text-xl font-bold">Stay in touch</h2>
          <p className="mt-2 text-sm text-ink-soft">
            Call <a href={STORE.phoneHref} className="underline">{STORE.phone}</a> or{" "}
            <Link href="/contact" className="underline">send us a message</Link>.
          </p>
          <SocialIcons className="mt-4 justify-center" />
        </section>
      </div>
    </div>
  );
}
