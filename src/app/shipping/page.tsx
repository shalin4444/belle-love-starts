export const metadata = { title: "Shipping & Returns | Belle Love Starts" };

const faqs = [
  {
    q: "How long does delivery take?",
    a: "Orders within Colombo typically arrive in 1–2 business days. Island-wide delivery takes 2–4 business days.",
  },
  {
    q: "What does shipping cost?",
    a: "A flat Rs. 450 on all orders, free on orders over Rs. 6,000.",
  },
  {
    q: "What's your return policy?",
    a: "Unopened items can be returned within 7 days of delivery for a full refund. Opened skincare and makeup can't be returned for hygiene reasons.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "Koko (pay in 3 instalments), Dialog Genie, and cash on delivery.",
  },
];

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <h1 className="font-display text-3xl sm:text-4xl mb-10">Shipping & returns</h1>
      <div className="divide-y divide-ink/10">
        {faqs.map((f) => (
          <div key={f.q} className="py-6">
            <h3 className="font-medium text-ink">{f.q}</h3>
            <p className="text-sm text-ink-soft mt-2 leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
