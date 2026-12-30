import { FREE_SHIPPING_OVER_LKR, shippingFor } from "@/lib/store";
import { formatLkr } from "@/lib/data";

/** Tells the shopper how far the bag is from free delivery. */
export function FreeShippingNote({ subtotalLkr }: { subtotalLkr: number }) {
  const free = shippingFor(subtotalLkr) === 0;
  const remaining = FREE_SHIPPING_OVER_LKR - subtotalLkr + 1;
  return (
    <div>
      <p className="text-xs">
        {free ? (
          <b>You get free island-wide delivery.</b>
        ) : (
          <>
            Add <b>{formatLkr(remaining)}</b> more for free delivery.
          </>
        )}
      </p>
      <div className="mt-2 h-1 rounded-full bg-ink/10">
        <div
          className="h-1 rounded-full bg-ink transition-[width]"
          style={{ width: `${Math.min(100, (subtotalLkr / FREE_SHIPPING_OVER_LKR) * 100)}%` }}
        />
      </div>
    </div>
  );
}
