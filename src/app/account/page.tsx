"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

export default function AccountPage() {
  const [mode, setMode] = useState<"sign-in" | "create">("sign-in");

  return (
    <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="flex rounded-full bg-cream-deep p-1 mb-10">
        {(["sign-in", "create"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={cn(
              "flex-1 py-2.5 rounded-full text-sm font-medium transition-colors",
              mode === m ? "bg-ink text-cream" : "text-ink-soft"
            )}
          >
            {m === "sign-in" ? "Sign in" : "Create account"}
          </button>
        ))}
      </div>

      <h1 className="font-display text-2xl mb-6">
        {mode === "sign-in" ? "Welcome back" : "Create your account"}
      </h1>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        {mode === "create" && <input required placeholder="Full name" className="input" />}
        <input required type="email" placeholder="Email address" className="input" />
        <input required type="password" placeholder="Password" className="input" />
        <button className="btn-primary w-full py-3 rounded-full text-sm font-medium">
          {mode === "sign-in" ? "Sign in" : "Create account"}
        </button>
      </form>

      {mode === "sign-in" && (
        <button className="text-xs text-ink-soft hover:text-rose mt-4 block mx-auto">
          Forgot your password?
        </button>
      )}
    </div>
  );
}
