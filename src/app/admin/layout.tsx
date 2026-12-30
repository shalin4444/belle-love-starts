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
    <div className="mx-auto max-w-[1280px] px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <h1 className="font-retail text-2xl uppercase tracking-tight text-ink">Admin</h1>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold uppercase tracking-wide">
          <Link href="/admin/products" className="text-ink hover:text-rose transition-colors">
            Products
          </Link>
          <Link href="/admin/orders" className="text-ink hover:text-rose transition-colors">
            Orders
          </Link>
          <Link href="/admin/messages" className="text-ink hover:text-rose transition-colors">
            Messages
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
