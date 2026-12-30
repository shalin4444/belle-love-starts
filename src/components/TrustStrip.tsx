import { Truck, ShieldCheck, Leaf, Wallet } from "lucide-react";

const items = [
  { icon: Truck, label: "Island-wide delivery", detail: "2–4 business days" },
  { icon: Wallet, label: "Pay in 3 with Koko", detail: "0% interest, no hassle" },
  { icon: ShieldCheck, label: "Secure checkout", detail: "Verified payment partners" },
  { icon: Leaf, label: "Cruelty-free formulas", detail: "Always, no exceptions" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-ink/10 bg-cream-deep/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map(({ icon: Icon, label, detail }) => (
          <div key={label} className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-cream flex items-center justify-center shrink-0">
              <Icon className="h-4.5 w-4.5 text-rose" />
            </div>
            <div>
              <p className="text-sm font-medium text-ink leading-tight">{label}</p>
              <p className="text-xs text-ink-soft">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
