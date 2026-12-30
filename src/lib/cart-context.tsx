"use client";

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { CartLine, Product } from "./types";
import { products } from "./data";
import { saleDiscountFor } from "./store";

interface CartContextValue {
  lines: CartLine[];
  addItem: (product: Product, variantId: string, quantity?: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clear: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  count: number;
  subtotalLkr: number;
  /** Extra money off sale items; subtract from the subtotal. */
  discountLkr: number;
  /** False until the saved bag has been read, so pages don't flash "empty". */
  hydrated: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "bls-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // storage may be unavailable; fail silently
    }
  }, [lines, hydrated]);

  const addItem: CartContextValue["addItem"] = (product, variantId, quantity = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.productId === product.id && l.variantId === variantId);
      if (existing) {
        return prev.map((l) =>
          l.productId === product.id && l.variantId === variantId
            ? { ...l, quantity: l.quantity + quantity }
            : l
        );
      }
      return [...prev, { productId: product.id, variantId, quantity }];
    });
    setIsOpen(true);
  };

  const removeItem: CartContextValue["removeItem"] = (productId, variantId) => {
    setLines((prev) => prev.filter((l) => !(l.productId === productId && l.variantId === variantId)));
  };

  const updateQuantity: CartContextValue["updateQuantity"] = (productId, variantId, quantity) => {
    setLines((prev) =>
      prev
        .map((l) => (l.productId === productId && l.variantId === variantId ? { ...l, quantity } : l))
        .filter((l) => l.quantity > 0)
    );
  };

  const clear = () => setLines([]);

  const count = lines.reduce((sum, l) => sum + l.quantity, 0);

  const subtotalLkr = useMemo(() => {
    return lines.reduce((sum, line) => {
      const product = products.find((p) => p.id === line.productId);
      const variant = product?.variants.find((v) => v.id === line.variantId);
      if (!product || !variant) return sum;
      return sum + variant.priceLkr * line.quantity;
    }, 0);
  }, [lines]);

  const discountLkr = useMemo(
    () =>
      saleDiscountFor(
        lines.flatMap((line) => {
          const product = products.find((p) => p.id === line.productId);
          const variant = product?.variants.find((v) => v.id === line.variantId);
          if (!product || !variant) return [];
          return [{ priceLkr: variant.priceLkr, basePriceLkr: product.priceLkr, compareAtLkr: product.compareAtLkr, quantity: line.quantity }];
        }),
      ),
    [lines],
  );

  return (
    <CartContext.Provider
      value={{ lines, addItem, removeItem, updateQuantity, clear, isOpen, setIsOpen, count, subtotalLkr, discountLkr, hydrated }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
