import Link from "next/link";
import { categories } from "@/lib/data";
import { STORE } from "@/lib/store";
import { SocialIcons } from "./SocialIcons";

const columns = [
  {
    heading: "Shop",
    links: categories.map((c) => ({ href: `/shop?category=${c.id}`, label: c.label })),
  },
  {
    heading: "About",
    links: [
      { href: "/about", label: "Our story" },
      { href: "/contact", label: "Get in touch" },
    ],
  },
  {
    heading: "Help",
    links: [
      { href: "/contact", label: "Contact us" },
      { href: "/shipping", label: "Shipping & returns" },
      { href: "/account", label: "Track an order" },
    ],
  },
];

export function Footer() {
  return (
    <footer>
      <div className="bg-cream-deep">
        <div className="mx-auto grid max-w-[1280px] gap-4 px-4 sm:px-6 py-6 text-center text-sm sm:grid-cols-3">
          {[
            { href: "/account", bold: "Your account", text: "Sign in to track orders" },
            { href: "/shipping", bold: "Island-wide delivery", text: "Free over Rs. 6,000" },
            { href: "/contact", bold: "Need help?", text: "Contact our team" },
          ].map((i) => (
            <Link key={i.bold} href={i.href} className="hover:underline">
              <b className="block">{i.bold}</b>
              {i.text}
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-ink text-cream">
        <div className="mx-auto max-w-[1280px] px-4 py-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
            {columns.map((col) => (
              <div key={col.heading}>
                <p className="mb-3 text-sm font-bold">{col.heading}</p>
                <ul className="space-y-2 text-sm text-cream/75">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2">
              <p className="mb-3 text-sm font-bold">Join Belle Love Starts</p>
              <p className="mb-4 text-sm text-cream/75">Create an account to check out faster and track orders.</p>
              <Link
                href="/account"
                className="inline-block rounded-full border border-cream px-6 py-2.5 text-sm font-bold hover:bg-cream hover:text-ink"
              >
                Sign Up
              </Link>
              <p className="mt-6 text-sm text-cream/75">
                <a href={STORE.phoneHref} className="hover:underline">{STORE.phone}</a>
                <br />
                <a href={`mailto:${STORE.email}`} className="hover:underline">{STORE.email}</a>
              </p>
              <SocialIcons className="mt-4" />
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-cream/20 pt-5 text-xs text-cream/60 sm:flex-row">
            <span>&copy; 2026 Belle Love Starts. All rights reserved.</span>
            <span>{STORE.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
