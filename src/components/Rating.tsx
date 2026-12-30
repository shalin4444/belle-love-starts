import { Star } from "lucide-react";

/** Star row. Renders nothing for products that have no reviews. */
export function Rating({ rating, count, className }: { rating: number; count: number; className?: string }) {
  if (!count) return null;
  return (
    <div className={`flex items-center gap-1 ${className ?? ""}`} aria-label={`${rating} out of 5 stars, ${count} reviews`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-3 w-3 ${i < Math.round(rating) ? "fill-ink text-ink" : "text-ink/30"}`} />
      ))}
      <span className="text-xs text-ink-soft">({count})</span>
    </div>
  );
}
