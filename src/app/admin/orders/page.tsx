"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatLkr } from "@/lib/data";

interface AdminOrder {
  id: string;
  status: string;
  totalLkr: number;
  shippingName: string;
  createdAt: string;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[] | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetch(`/api/admin/orders?page=${page}`)
      .then((res) => res.json())
      .then((data) => {
        setOrders(data.orders ?? []);
        setTotal(data.total ?? 0);
      });
  }, [page]);

  const pageSize = 25;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div>
      <p className="text-sm text-ink-soft mb-6">{total} {total === 1 ? "order" : "orders"}</p>
      {orders === null ? (
        <p className="text-sm text-ink-soft">Loading…</p>
      ) : orders.length === 0 ? (
        <p className="text-sm text-ink-soft">No orders yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-bold uppercase tracking-wide text-ink-soft border-b border-line">
                <th className="py-3 pr-4">Order</th>
                <th className="py-3 pr-4">Customer</th>
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 pr-4">Total</th>
                <th className="py-3" />
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-line/60">
                  <td className="py-3 pr-4 font-mono text-xs">{o.id.slice(0, 8)}</td>
                  <td className="py-3 pr-4">{o.shippingName}</td>
                  <td className="py-3 pr-4">
                    {new Date(o.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 pr-4 capitalize">{o.status}</td>
                  <td className="py-3 pr-4">{formatLkr(o.totalLkr)}</td>
                  <td className="py-3">
                    <Link
                      href={`/admin/orders/${o.id}`}
                      className="text-xs font-bold uppercase tracking-wide text-rose"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex items-center justify-between mt-6 text-sm">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="font-bold uppercase text-xs tracking-wide disabled:opacity-30"
            >
              Previous
            </button>
            <span className="text-ink-soft">
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="font-bold uppercase text-xs tracking-wide disabled:opacity-30"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
