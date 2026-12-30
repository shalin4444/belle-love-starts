import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session?.user) {
    redirect("/account");
  }
  if (session.user.role !== "admin") {
    redirect("/");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-retail text-2xl uppercase tracking-tight text-ink">Admin</h1>
        <nav className="flex gap-6 text-xs font-bold uppercase tracking-wide">
          <Link href="/admin/products" className="text-ink hover:text-rose transition-colors">
            Products
          </Link>
          <Link href="/admin/orders" className="text-ink hover:text-rose transition-colors">
            Orders
          </Link>
          <Link href="/" className="text-ink-soft hover:text-rose transition-colors">
            Back to store
          </Link>
        </nav>
      </div>
      {children}
    </div>
  );
}
