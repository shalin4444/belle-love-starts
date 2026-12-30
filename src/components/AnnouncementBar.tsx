import Link from "next/link";

export function AnnouncementBar() {
  return (
    <Link
      href="/shipping"
      className="block bg-cream-deep px-4 py-2 text-center text-xs text-ink hover:underline"
    >
      <b>Free island-wide delivery</b> on orders over Rs. 6,000 ›
    </Link>
  );
}
