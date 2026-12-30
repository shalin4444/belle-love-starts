import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function CheckoutSuccessPage() {
  return (
    <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8 py-24 text-center">
      <CheckCircle2 className="h-12 w-12 mx-auto text-rose" />
      <h1 className="font-display text-3xl mt-6">Thank you for your order</h1>
      <p className="text-sm text-ink-soft mt-3">
        A confirmation has been sent to your email. We&apos;ll let you know as soon as it ships.
      </p>
      <Link href="/shop" className="btn-primary inline-block mt-8 px-7 py-3 rounded-full text-sm">
        Continue shopping
      </Link>
    </div>
  );
}
