const messages = [
  "Free island-wide delivery on orders over Rs. 6,000",
  "New in: Midnight Bloom Eau de Parfum",
  "Pay in 3 with Koko at checkout",
  "Thoughtfully made. Beautifully simple.",
];

export function AnnouncementBar() {
  const loop = [...messages, ...messages];
  return (
    <div className="bg-ink text-cream text-[11px] font-semibold uppercase tracking-wider overflow-hidden">
      <div className="flex gap-16 whitespace-nowrap py-2 animate-marquee">
        {loop.map((m, i) => (
          <span key={i} className="inline-flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-rose" />
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
