"use client";

export function Newsletter() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
      <div className="texture-veil relative rounded-md bg-ink text-cream px-6 sm:px-14 py-14 sm:py-16 text-center overflow-hidden">
        <h2 className="font-retail text-2xl sm:text-3xl uppercase tracking-tight">Join the inner circle</h2>
        <p className="mt-3 text-sm text-cream/70 max-w-md mx-auto">
          New launches, restock alerts and the occasional discount — no spam, ever.
        </p>
        <form className="mt-7 max-w-sm mx-auto flex gap-2" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            required
            placeholder="Your email address"
            className="flex-1 min-w-0 rounded-full px-4 py-3 text-sm text-ink bg-cream placeholder:text-ink-soft focus:outline-none focus:ring-2 focus:ring-gold"
          />
          <button className="rounded-full bg-gold text-ink px-5 py-3 text-sm font-medium hover:bg-gold-soft transition-colors shrink-0">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
