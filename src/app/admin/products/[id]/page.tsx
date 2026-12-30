"use client";

import { categories } from "@/lib/data";
import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";

interface AdminProductDetail {
  id: string;
  name: string;
  brand: string;
  tagline: string;
  description: string;
  category: string;
  image: string | null;
  priceLkr: number;
  compareAtLkr: number | null;
  inStock: boolean;
  isNew: boolean;
  isBestseller: boolean;
  sku: string | null;
}

export default function AdminProductEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [product, setProduct] = useState<AdminProductDetail | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/admin/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data.product));
  }, [id]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!product) return;
    setSaving(true);
    setError(null);
    const res = await fetch(`/api/admin/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: product.name,
        brand: product.brand,
        tagline: product.tagline,
        description: product.description,
        category: product.category,
        image: product.image,
        priceLkr: product.priceLkr,
        compareAtLkr: product.compareAtLkr,
        inStock: product.inStock,
        isNew: product.isNew,
        isBestseller: product.isBestseller,
        sku: product.sku,
      }),
    });
    setSaving(false);
    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "Failed to save");
      return;
    }
    router.push("/admin/products");
  }

  async function handleDelete() {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    router.push("/admin/products");
  }

  if (!product) return <p className="text-sm text-ink-soft">Loading…</p>;

  return (
    <form onSubmit={handleSave} className="max-w-xl space-y-5">
      <div>
        <label className="text-xs font-bold uppercase tracking-wide text-ink-soft block mb-1.5">
          Name
        </label>
        <input
          className="input"
          value={product.name}
          onChange={(e) => setProduct({ ...product, name: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-bold uppercase tracking-wide text-ink-soft block mb-1.5">
            Brand
          </label>
          <input
            className="input"
            value={product.brand}
            onChange={(e) => setProduct({ ...product, brand: e.target.value })}
          />
        </div>
        <div>
          <label className="text-xs font-bold uppercase tracking-wide text-ink-soft block mb-1.5">
            Category
          </label>
          <select
            className="input"
            value={product.category}
            onChange={(e) => setProduct({ ...product, category: e.target.value })}
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="text-xs font-bold uppercase tracking-wide text-ink-soft block mb-1.5">
          Tagline
        </label>
        <input
          className="input"
          value={product.tagline}
          onChange={(e) => setProduct({ ...product, tagline: e.target.value })}
        />
      </div>

      <div>
        <label className="text-xs font-bold uppercase tracking-wide text-ink-soft block mb-1.5">
          Description
        </label>
        <textarea
          className="input min-h-28"
          value={product.description}
          onChange={(e) => setProduct({ ...product, description: e.target.value })}
        />
      </div>

      <div>
        <label className="text-xs font-bold uppercase tracking-wide text-ink-soft block mb-1.5">
          Image path
        </label>
        <input
          className="input"
          placeholder="/products/example.webp"
          value={product.image ?? ""}
          onChange={(e) => setProduct({ ...product, image: e.target.value || null })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-bold uppercase tracking-wide text-ink-soft block mb-1.5">
            Price (LKR)
          </label>
          <input
            type="number"
            className="input"
            value={product.priceLkr}
            onChange={(e) => setProduct({ ...product, priceLkr: Number(e.target.value) })}
          />
        </div>
        <div>
          <label className="text-xs font-bold uppercase tracking-wide text-ink-soft block mb-1.5">
            Compare-at price (LKR)
          </label>
          <input
            type="number"
            className="input"
            value={product.compareAtLkr ?? ""}
            onChange={(e) =>
              setProduct({
                ...product,
                compareAtLkr: e.target.value ? Number(e.target.value) : null,
              })
            }
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-6 text-sm">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={product.inStock}
            onChange={(e) => setProduct({ ...product, inStock: e.target.checked })}
          />
          In stock
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={product.isNew}
            onChange={(e) => setProduct({ ...product, isNew: e.target.checked })}
          />
          New
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={product.isBestseller}
            onChange={(e) => setProduct({ ...product, isBestseller: e.target.checked })}
          />
          Bestseller
        </label>
      </div>

      {error && <p className="text-sm text-rose">{error}</p>}

      <div className="flex gap-3 pt-2">
        <button
          disabled={saving}
          className="btn-primary px-6 py-2.5 rounded-full text-sm font-bold disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save changes"}
        </button>
        <button
          type="button"
          onClick={handleDelete}
          className="px-6 py-2.5 rounded-full text-sm font-bold text-rose border border-rose"
        >
          Delete product
        </button>
      </div>
    </form>
  );
}
