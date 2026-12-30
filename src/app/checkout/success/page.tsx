import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { STORE } from "@/lib/store";

export default async function CheckoutSuccessPage({ searchParams }: PageProps<"/checkout/success">) {
  const { order } = await searchParams;
  const orderNumber = typeof order === "string" ? order.slice(0, 8).toUpperCase() : null;

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <CheckCircle2 className="h-12 w-12 mx-auto text-rose" />
      <h1 className="font-retail text-2xl sm:text-3xl uppercase tracking-tight mt-6">Thank you for your order</h1>
      {orderNumber && (
        <p className="mt-4 text-sm">
          Order number <b>#{orderNumber}</b>
        </p>
      )}
      <p className="text-sm text-ink-soft mt-2">
        Keep this number. Questions about your order? Call{" "}
        <a href={STORE.phoneHref} className="underline">{STORE.phone}</a> or email{" "}
        <a href={`mailto:${STORE.email}`} className="underline">{STORE.email}</a>.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className="btn-primary px-7 py-3 rounded-full text-sm font-bold">
          Continue shopping
        </Link>
        <Link href="/account" className="btn-outline px-7 py-3 rounded-full text-sm font-bold">
          View my orders
        </Link>
      </div>
    </div>
  );
}
