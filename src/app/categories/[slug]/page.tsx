import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/commerce/product-card";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { Button } from "@/components/ui/button";
import { categories, getCategoryBySlug, getProductsByCategory } from "@/domain/catalog";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return { title: "Category not found" };
  }
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(category.slug);
  const otherCategories = categories.filter((item) => item.slug !== category.slug);

  return (
    <StorefrontShell>
      <section className="border-border bg-ivory border-b">
        <div className="container-editorial py-10 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="text-muted flex flex-wrap items-center gap-1 text-sm"
          >
            <Link href="/shop" className="hover:text-forest hover:underline">
              Shop
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden />
            <span className="text-forest">{category.name}</span>
          </nav>
          <h1 className="font-display text-forest mt-4 max-w-3xl text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
            {category.name}
          </h1>
          <p className="text-muted mt-4 max-w-2xl text-base leading-7 sm:text-lg">
            {category.description}
          </p>
        </div>
      </section>

      <section className="container-shell py-12 sm:py-16">
        <div className="border-border flex items-end justify-between gap-4 border-b pb-5">
          <h2 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em]">
            Products in this department
          </h2>
          <p className="text-muted font-mono text-xs tabular-nums">
            {categoryProducts.length} {categoryProducts.length === 1 ? "record" : "records"}
          </p>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {categoryProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="border-border mt-8 rounded-[var(--radius-lg)] border bg-white p-8">
            <h3 className="text-forest text-xl font-bold">
              No demo products in this department yet.
            </h3>
            <p className="text-muted mt-2 max-w-2xl text-sm leading-6">
              The catalogue is still being assembled. Browse the full demo shop or contact the
              business once verified product data is configured.
            </p>
            <Button href="/shop" className="mt-5">
              Browse all products
            </Button>
          </div>
        )}

        <div className="border-border mt-12 border-t pt-8">
          <h2 className="text-walnut text-xs font-bold tracking-[0.16em] uppercase">
            Other departments
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                href={`/categories/${item.slug}`}
                className="border-border text-forest hover:border-oak/50 hover:bg-subtle-surface inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm font-semibold transition-colors"
              >
                {item.name}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </StorefrontShell>
  );
}
