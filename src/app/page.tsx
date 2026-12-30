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
      <FeaturedProducts
        title="Chosen for you"
        subtitle="Bestsellers loved again and again"
        products={bestsellers}
        viewAllHref="/shop"
      />
      <TrustStrip />
      <CategoryStrip />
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
