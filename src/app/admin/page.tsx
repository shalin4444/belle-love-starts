import Link from "next/link";

export default function AdminHomePage() {
  return (
    <div className="grid sm:grid-cols-2 gap-6 max-w-2xl">
      <Link
        href="/admin/products"
        className="rounded-sm border border-line p-6 hover:border-ink transition-colors"
      >
        <h2 className="font-retail text-lg uppercase mb-1">Products</h2>
        <p className="text-sm text-ink-soft">Edit catalog details, stock and pricing.</p>
      </Link>
      <Link
        href="/admin/orders"
        className="rounded-sm border border-line p-6 hover:border-ink transition-colors"
      >
        <h2 className="font-retail text-lg uppercase mb-1">Orders</h2>
        <p className="text-sm text-ink-soft">View customer orders and update fulfillment status.</p>
      </Link>
      <Link
        href="/admin/messages"
        className="rounded-sm border border-line p-6 hover:border-ink transition-colors"
      >
        <h2 className="font-retail text-lg uppercase mb-1">Messages</h2>
        <p className="text-sm text-ink-soft">Read what customers sent through the contact page.</p>
      </Link>
    </div>
  );
}
