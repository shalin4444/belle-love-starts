"use client";

import { useEffect, useState, use } from "react";
import { formatLkr } from "@/lib/data";

interface OrderItem {
  id: string;
  productName: string;
  variantLabel: string;
  unitPriceLkr: number;
  quantity: number;
}

interface OrderDetail {
  id: string;
  status: string;
  subtotalLkr: number;
  shippingLkr: number;
  totalLkr: number;
  shippingName: string;
  shippingAddress: string;
  shippingCity: string;
  shippingPhone: string | null;
  paymentMethod: string;
  createdAt: string;
  items: OrderItem[];
}

const statuses = ["pending", "paid", "fulfilled", "cancelled"] as const;

export default function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/admin/orders/${id}`)
      .then((res) => res.json())
      .then((data) => setOrder(data.order));
  }, [id]);

  async function updateStatus(status: string) {
    if (!order) return;
    setSaving(true);
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setSaving(false);
    if (res.ok) setOrder({ ...order, status });
  }

  if (!order) return <p className="text-sm text-ink-soft">Loading…</p>;

  return (
    <div className="max-w-xl">
      <h2 className="font-retail text-lg uppercase mb-1">
        Order #{order.id.slice(0, 8)}
      </h2>
      <p className="text-sm text-ink-soft mb-6">
        {new Date(order.createdAt).toLocaleString()}
      </p>

      <div className="rounded-sm border border-line p-5 mb-6">
        <h3 className="text-xs font-bold uppercase tracking-wide text-ink-soft mb-3">
          Shipping
        </h3>
        <p className="text-sm">{order.shippingName}</p>
        <p className="text-sm text-ink-soft">{order.shippingAddress}, {order.shippingCity}</p>
        {order.shippingPhone && <p className="text-sm text-ink-soft">{order.shippingPhone}</p>}
        <p className="text-xs text-ink-soft mt-2 capitalize">Payment: {order.paymentMethod}</p>
      </div>

      <div className="rounded-sm border border-line p-5 mb-6">
        <h3 className="text-xs font-bold uppercase tracking-wide text-ink-soft mb-3">Items</h3>
        <div className="space-y-2">
          {order.items.map((it) => (
            <div key={it.id} className="flex justify-between text-sm">
              <span>
                {it.productName} ({it.variantLabel}) &times; {it.quantity}
              </span>
              <span>{formatLkr(it.unitPriceLkr * it.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-line mt-4 pt-3 space-y-1 text-sm">
          <div className="flex justify-between text-ink-soft">
            <span>Subtotal</span>
            <span>{formatLkr(order.subtotalLkr)}</span>
          </div>
          {order.subtotalLkr + order.shippingLkr > order.totalLkr && (
            <div className="flex justify-between text-rose">
              <span>Discount</span>
              <span>−{formatLkr(order.subtotalLkr + order.shippingLkr - order.totalLkr)}</span>
            </div>
          )}
          <div className="flex justify-between text-ink-soft">
            <span>Shipping</span>
            <span>{formatLkr(order.shippingLkr)}</span>
          </div>
          <div className="flex justify-between font-bold">
            <span>Total</span>
            <span>{formatLkr(order.totalLkr)}</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold uppercase tracking-wide text-ink-soft mb-2">Status</h3>
        <div className="flex gap-2">
          {statuses.map((s) => (
            <button
              key={s}
              disabled={saving}
              onClick={() => updateStatus(s)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide border disabled:opacity-60 ${
                order.status === s ? "bg-ink text-cream border-ink" : "border-line text-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
