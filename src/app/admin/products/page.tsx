"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatLkr } from "@/lib/data";

interface AdminProduct {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  priceLkr: number;
  inStock: boolean;
  isNew: boolean;
  isBestseller: boolean;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProduct[] | null>(null);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams({ page: String(page) });
    if (q) params.set("q", q);
    fetch(`/api/admin/products?${params}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products ?? []);
        setTotal(data.total ?? 0);
      });
  }, [q, page]);

  const pageSize = 25;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div>
      <div className="flex items-center justify-between mb-6 gap-4">
        <input
          placeholder="Search products…"
          className="input max-w-xs"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
        />
        <span className="text-sm text-ink-soft">{total} products</span>
      </div>

      {products === null ? (
        <p className="text-sm text-ink-soft">Loading…</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-bold uppercase tracking-wide text-ink-soft border-b border-line">
                <th className="py-3 pr-4">Name</th>
                <th className="hidden py-3 pr-4 md:table-cell">Brand</th>
                <th className="hidden py-3 pr-4 md:table-cell">Category</th>
                <th className="py-3 pr-4">Price</th>
                <th className="py-3 pr-4">Stock</th>
                <th className="hidden py-3 pr-4 md:table-cell">Flags</th>
                <th className="py-3" />
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-line/60">
                  <td className="py-3 pr-4 max-w-[140px] md:max-w-[280px] truncate">{p.name}</td>
                  <td className="hidden py-3 pr-4 md:table-cell">{p.brand}</td>
                  <td className="hidden py-3 pr-4 capitalize md:table-cell">{p.category}</td>
                  <td className="py-3 pr-4">{formatLkr(p.priceLkr)}</td>
                  <td className="py-3 pr-4">
                    {p.inStock ? (
                      <span className="text-xs font-bold text-ink">In stock</span>
                    ) : (
                      <span className="text-xs font-bold text-rose">Out of stock</span>
                    )}
                  </td>
                  <td className="hidden py-3 pr-4 text-xs text-ink-soft md:table-cell">
                    {[p.isNew && "New", p.isBestseller && "Bestseller"].filter(Boolean).join(", ") || "—"}
                  </td>
                  <td className="py-3">
                    <Link
                      href={`/admin/products/${p.id}`}
                      className="text-xs font-bold uppercase tracking-wide text-rose"
                    >
                      Edit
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
