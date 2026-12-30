import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts, products } from "@/lib/data";
import { ProductDetail } from "./ProductDetail";
import { FeaturedProducts } from "@/components/FeaturedProducts";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProductBySlug((await params).slug);
  if (!product) return {};
  return {
    title: `${product.name} | Belle Love Starts`,
    description: product.description.split("\n")[0].slice(0, 155),
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:py-14">
      <ProductDetail product={product} />
      {related.length > 0 && (
        <div className="mt-10">
          <FeaturedProducts title="You may also like" products={related} />
        </div>
      )}
    </div>
  );
}
