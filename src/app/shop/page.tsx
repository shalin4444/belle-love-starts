import { Suspense } from "react";
import { ShopView } from "./ShopView";

export const metadata = { title: "Shop | Belle Love Starts" };

export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ShopView />
    </Suspense>
  );
}
