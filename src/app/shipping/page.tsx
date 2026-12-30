import type { Metadata } from "next";
import Link from "next/link";
import { Truck, RotateCcw, Wallet, ChevronDown } from "lucide-react";
import { FREE_SHIPPING_OVER_LKR, SHIPPING_FLAT_LKR, STORE } from "@/lib/store";
import { formatLkr } from "@/lib/data";

export const metadata: Metadata = { title: "Shipping & returns | Belle Love Starts" };

const fee = formatLkr(SHIPPING_FLAT_LKR);
const threshold = formatLkr(FREE_SHIPPING_OVER_LKR);

const highlights = [
  { icon: Truck, title: "Island-wide delivery", text: `${fee} flat, free over ${threshold}` },
  { icon: RotateCcw, title: "7-day returns", text: "On unopened items" },
  { icon: Wallet, title: "Ways to pay", text: "Koko, Dialog Genie or cash on delivery" },
];

const faqs = [
  {
    q: "How long does delivery take?",
    a: "Orders within Colombo typically arrive in 1–2 business days. Island-wide delivery takes 2–4 business days.",
  },
  { q: "What does shipping cost?", a: `A flat ${fee}. Delivery is free on orders over ${threshold}.` },
  {
    q: "What's your return policy?",
    a: "Unopened items can be returned within 7 days of delivery for a full refund. Opened skincare and makeup can't be returned for hygiene reasons.",
  },
  { q: "Which payment methods do you accept?", a: "Koko (pay in 3 instalments), Dialog Genie, and cash on delivery." },
  { q: "How do I track my order?", a: "Sign in to your account to see your order history and the status of each order." },
];

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:py-14">
      <h1 className="font-retail text-2xl sm:text-3xl uppercase tracking-tight">Shipping &amp; returns</h1>

      <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        {highlights.map(({ icon: Icon, title, text }) => (
          <li key={title} className="rounded-sm bg-cream-deep p-5">
            <Icon className="h-6 w-6" />
            <p className="mt-3 text-sm font-bold">{title}</p>
            <p className="text-sm text-ink-soft">{text}</p>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-10 max-w-3xl divide-y divide-line border-y border-line">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>

      <p className="mt-8 text-center text-sm">
        Still need help? <Link href="/contact" className="underline">Contact us</Link> or call{" "}
        <a href={STORE.phoneHref} className="underline">{STORE.phone}</a>.
      </p>
    </div>
  );
}
