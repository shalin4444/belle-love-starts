"use client";

import { useEffect, useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { formatLkr } from "@/lib/data";

interface OrderItem {
  id: string;
  productName: string;
  variantLabel: string;
  unitPriceLkr: number;
  quantity: number;
}

interface Order {
  id: string;
  status: string;
  totalLkr: number;
  subtotalLkr: number;
  shippingLkr: number;
  createdAt: string;
  items: OrderItem[];
}

function AuthForms() {
  const [mode, setMode] = useState<"sign-in" | "create">("sign-in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (mode === "create") {
        const res = await fetch("/api/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error ?? "Something went wrong");
          setSubmitting(false);
          return;
        }
      }
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      if (result?.error) {
        setError("Incorrect email or password");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-10 sm:py-16">
      <div className="flex rounded-full bg-cream-deep p-1 mb-10">
        {(["sign-in", "create"] as const).map((m) => (
          <button
            key={m}
            onClick={() => {
              setMode(m);
              setError(null);
            }}
            className={cn(
              "flex-1 py-2.5 rounded-full text-sm font-medium transition-colors",
              mode === m ? "bg-ink text-cream" : "text-ink-soft"
            )}
          >
            {m === "sign-in" ? "Sign in" : "Create account"}
          </button>
        ))}
      </div>

      <h1 className="font-retail text-2xl uppercase tracking-tight">
        {mode === "sign-in" ? "Welcome back" : "Create your account"}
      </h1>
      <p className="mt-2 mb-6 text-sm text-ink-soft">
        {mode === "sign-in" ? "Sign in to see your orders." : "Track your orders and check out faster."}
      </p>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {mode === "create" && (
          <input
            placeholder="Full name"
            aria-label="Full name"
            autoComplete="name"
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}
        <input
          required
          type="email"
          placeholder="Email address"
          aria-label="Email address"
          autoComplete="email"
          className="input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div className="relative">
          <input
            required
            type={showPassword ? "text" : "password"}
            placeholder={mode === "create" ? "Password (8 characters or more)" : "Password"}
            aria-label="Password"
            autoComplete={mode === "create" ? "new-password" : "current-password"}
            className="input pr-16"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={mode === "create" ? 8 : undefined}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-0 px-4 text-xs font-bold underline"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        {error && <p className="text-sm text-rose" role="alert">{error}</p>}
        <button
          disabled={submitting}
          className="btn-primary w-full py-3 rounded-full text-sm font-medium disabled:opacity-60"
        >
          {submitting
            ? "Please wait…"
            : mode === "sign-in"
              ? "Sign in"
              : "Create account"}
        </button>
      </form>
    </div>
  );
}

function OrderHistory() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setOrders(data.orders ?? []);
      })
      .catch(() => {
        if (!cancelled) setError("Couldn't load your orders.");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) return <p className="text-sm text-ink-soft">{error}</p>;
  if (orders === null) return <p className="text-sm text-ink-soft">Loading your orders…</p>;
  if (orders.length === 0)
    return (
      <div className="rounded-sm bg-cream-deep p-8 text-center">
        <p className="text-sm">You haven&apos;t placed any orders yet.</p>
        <Link href="/shop" className="btn-primary mt-4 inline-block rounded-full px-6 py-2.5 text-sm font-bold">
          Start shopping
        </Link>
      </div>
    );

  return (
    <div className="space-y-5">
      {orders.map((o) => (
        <div key={o.id} className="rounded-sm border border-line p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-ink">
                Order #{o.id.slice(0, 8)}
              </p>
              <p className="text-xs text-ink-soft">
                {new Date(o.createdAt).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wide px-2 py-1 rounded-sm bg-cream-deep text-ink">
              {o.status}
            </span>
          </div>
          <div className="space-y-1.5 mb-3">
            {o.items.map((it) => (
              <div key={it.id} className="flex justify-between text-sm text-ink-soft">
                <span>
                  {it.productName} ({it.variantLabel}) &times; {it.quantity}
                </span>
                <span>{formatLkr(it.unitPriceLkr * it.quantity)}</span>
              </div>
            ))}
          </div>
          {o.subtotalLkr + o.shippingLkr > o.totalLkr && (
            <div className="flex justify-between text-sm text-rose border-t border-line pt-3">
              <span>Discount</span>
              <span>−{formatLkr(o.subtotalLkr + o.shippingLkr - o.totalLkr)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm text-ink-soft border-t border-line pt-3 pb-1">
            <span>Shipping</span>
            <span>{o.shippingLkr ? formatLkr(o.shippingLkr) : "Free"}</span>
          </div>
          <div className="flex justify-between text-sm font-bold text-ink">
            <span>Total</span>
            <span>{formatLkr(o.totalLkr)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AccountPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div className="mx-auto max-w-md px-4 py-24 text-center text-sm text-ink-soft">Loading…</div>;
  }

  if (!session?.user) {
    return <AuthForms />;
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:py-16">
      <div className="flex items-start justify-between mb-10">
        <div>
          <h1 className="font-retail text-2xl uppercase tracking-tight mb-1">
            Hi{session.user.name ? `, ${session.user.name}` : ""}
          </h1>
          <p className="text-sm text-ink-soft">{session.user.email}</p>
        </div>
        <button
          onClick={() => signOut({ redirect: false })}
          className="text-xs font-bold uppercase tracking-wide text-ink-soft hover:text-rose"
        >
          Sign out
        </button>
      </div>

      <div className="mb-10 flex flex-wrap gap-2 text-sm">
        <Link href="/loves" className="rounded-full border border-line px-4 py-2 hover:border-ink">My loves</Link>
        <Link href="/contact" className="rounded-full border border-line px-4 py-2 hover:border-ink">Get help</Link>
        {session.user.role === "admin" && (
          <Link href="/admin" className="rounded-full border border-line px-4 py-2 hover:border-ink">Admin panel</Link>
        )}
      </div>

      <h2 className="font-retail text-lg uppercase tracking-tight text-ink mb-5">Order history</h2>
      <OrderHistory />
    </div>
  );
}
