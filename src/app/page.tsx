import { Hero } from "@/components/Hero";
import { BannerRow, WideBanner } from "@/components/PromoBanners";
import { CategoryStrip } from "@/components/CategoryStrip";
import { BrandStrip } from "@/components/BrandStrip";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { products } from "@/lib/data";

export default function Home() {
  const inStock = products.filter((p) => p.inStock);
  const bestsellers = inStock.filter((p) => p.isBestseller);
  const newArrivals = inStock.filter((p) => p.isNew);
  const onSale = inStock.filter((p) => p.compareAtLkr && p.compareAtLkr > p.priceLkr).slice(0, 18);

  return (
    <>
      <Hero />
      <FeaturedProducts title="Chosen for you" products={bestsellers} viewAllHref="/shop" />
      <BannerRow
        banners={[
          {
            eyebrow: "Cleanse",
            title: "Start with a clean slate",
            cta: "Shop cleansers",
            href: "/shop?q=cleans",
            image: "duo-cleanse",
          },
          {
            eyebrow: "Hair care",
            title: "A feast for thirsty hair",
            cta: "Shop haircare",
            href: "/shop?category=haircare",
            image: "duo-hair",
          },
        ]}
      />
      <FeaturedProducts title="New arrivals" products={newArrivals} viewAllHref="/shop?new=1" />
      <WideBanner
        eyebrow="Fragrance"
        title="Mists made for layering"
        cta="Shop fragrance"
        href="/shop?category=fragrance"
        image="wide-fragrance"
      />
      <FeaturedProducts title="Sale & offers" products={onSale} viewAllHref="/shop?sale=1" />
      <CategoryStrip />
      <BannerRow
        banners={[
          {
            eyebrow: "Scalp & strands",
            title: "Serums for fuller-looking hair",
            cta: "Shop now",
            href: "/shop?category=haircare",
            image: "duo-glow",
          },
          {
            eyebrow: "Wellness",
            title: "Beauty from within",
            cta: "Shop wellness",
            href: "/shop?category=wellness",
            image: "duo-wellness",
          },
          {
            eyebrow: "Delivery",
            title: "Free island-wide over Rs. 6,000",
            cta: "Delivery info",
            href: "/shipping",
            image: "tile-skincare",
          },
        ]}
      />
      <BrandStrip />
    </>
  );
}
