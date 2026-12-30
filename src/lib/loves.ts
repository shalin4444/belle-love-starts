"use client";

import { useCallback, useSyncExternalStore } from "react";

// Wishlist of product ids, kept in this browser only.
const KEY = "bls-loves";
const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache!;
}

function subscribe(listener: () => void) {
  // Pick up changes made in other tabs.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useLoves() {
  const ids = useSyncExternalStore(subscribe, read, () => EMPTY);

  const toggle = useCallback((id: string) => {
    const current = read();
    cache = current.includes(id) ? current.filter((x) => x !== id) : [id, ...current];
    try {
      window.localStorage.setItem(KEY, JSON.stringify(cache));
    } catch {
      // storage may be unavailable; keep the in-memory list
    }
    listeners.forEach((l) => l());
  }, []);

  return { ids, toggle };
}
