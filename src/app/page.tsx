import { Hero } from "@/components/Hero";
import { CategoryStrip } from "@/components/CategoryStrip";
import { TrustStrip } from "@/components/TrustStrip";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { Newsletter } from "@/components/Newsletter";
import { products } from "@/lib/data";

export default function Home() {
  const bestsellers = products.filter((p) => p.isBestseller);
  const newArrivals = products.filter((p) => p.isNew);

  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoryStrip />
      <FeaturedProducts
        title="Bestsellers"
        subtitle="Loved again and again"
        products={bestsellers}
        viewAllHref="/shop"
      />
      <FeaturedProducts
        title="New arrivals"
        subtitle="Just landed"
        products={newArrivals}
        viewAllHref="/shop"
      />
      <Newsletter />
    </>
  );
}
