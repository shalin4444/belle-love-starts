import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { STORE } from "@/lib/store";
import { SocialIcons } from "@/components/SocialIcons";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "Contact us | Belle Love Starts" };

export default function ContactPage() {
  const details = [
    { icon: Phone, label: "Helpline (24/7)", value: STORE.phone, href: STORE.phoneHref },
    { icon: Mail, label: "Email", value: STORE.email, href: `mailto:${STORE.email}` },
    { icon: MapPin, label: "Based in", value: STORE.location },
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:py-14">
      <h1 className="font-retail text-2xl sm:text-3xl uppercase tracking-tight">Contact us</h1>
      <p className="mt-2 max-w-xl text-sm text-ink-soft">
        Questions about an order or a product? Send us a message. We can also help you choose the product that suits you
        best.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section>
          <h2 className="mb-4 text-lg font-bold">Leave a message</h2>
          <ContactForm />
        </section>

        <aside className="h-fit rounded-sm bg-cream-deep p-6">
          <ul className="space-y-5">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-3 text-sm">
                <Icon className="mt-0.5 h-5 w-5 shrink-0" />
                <span>
                  <b className="block">{label}</b>
                  {href ? <a href={href} className="hover:underline">{value}</a> : value}
                </span>
              </li>
            ))}
          </ul>
          <SocialIcons className="mt-6" />
          <p className="mt-6 border-t border-ink/10 pt-4 text-sm">
            Delivery and returns questions are answered on the{" "}
            <Link href="/shipping" className="underline">shipping page</Link>.
          </p>
        </aside>
      </div>
    </div>
  );
}
