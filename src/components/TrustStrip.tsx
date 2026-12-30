import { Truck, ShieldCheck, Leaf, Wallet } from "lucide-react";

const items = [
  { icon: Truck, label: "Island-wide delivery", detail: "2–4 business days" },
  { icon: Wallet, label: "Pay in 3 with Koko", detail: "0% interest, no hassle" },
  { icon: ShieldCheck, label: "Secure checkout", detail: "Verified payment partners" },
  { icon: Leaf, label: "Cruelty-free formulas", detail: "Always, no exceptions" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-line bg-cream-deep">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map(({ icon: Icon, label, detail }) => (
          <div key={label} className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-cream flex items-center justify-center shrink-0 ring-1 ring-line">
              <Icon className="h-4 w-4 text-rose" />
            </div>
            <div>
              <p className="text-[13px] font-bold uppercase tracking-wide text-ink leading-tight">{label}</p>
              <p className="text-xs text-ink-soft">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
