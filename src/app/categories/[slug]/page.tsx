import type { Metadata } from "next";
import Image from "next/image";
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
    return { title: "Collection not found" };
  }
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/categories/${category.slug}` },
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
        <div className="container-editorial py-8 sm:py-12">
          <nav
            aria-label="Breadcrumb"
            className="text-muted flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.1em] uppercase"
          >
            <Link href="/shop" className="hover:text-forest transition-colors">
              Shop
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden />
            <span className="text-forest">{category.name}</span>
          </nav>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="editorial-label text-walnut">Collection</p>
              <h1 className="font-display text-forest mt-4 max-w-3xl text-4xl leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                {category.name}
              </h1>
              <p className="text-muted mt-5 max-w-2xl text-[15px] leading-7">
                {category.description}
              </p>
              <p className="text-muted mt-5 font-mono text-[10px] tracking-[0.1em] uppercase">
                {categoryProducts.length} material{categoryProducts.length === 1 ? "" : "s"} ·
                illustrative records
              </p>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden bg-[#e8e2d7] lg:col-span-5">
              <Image
                src={category.image}
                alt={`${category.name} material photograph`}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <p className="bg-ivory/90 text-forest absolute bottom-3 left-3 px-3 py-1.5 font-mono text-[9px] tracking-[0.12em] uppercase">
                Photography via Unsplash
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-editorial py-12 sm:py-16">
        <div className="border-border flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="editorial-label text-walnut">Materials</p>
            <h2 className="font-display text-forest mt-3 text-2xl leading-tight tracking-[-0.02em] sm:text-3xl">
              In this collection
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-forest decoration-copper/40 hover:decoration-copper text-sm font-semibold underline underline-offset-4"
          >
            View all materials
          </Link>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {categoryProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="border-border mt-10 max-w-xl border bg-[#fbf9f4] p-8">
            <h3 className="font-display text-forest text-2xl">
              No showcase materials in this collection yet.
            </h3>
            <p className="text-muted mt-3 max-w-2xl text-sm leading-6">
              This demonstration catalogue is still being assembled. Browse the full collection or
              open another material collection.
            </p>
            <Button href="/shop" className="mt-5">
              Browse all materials
            </Button>
          </div>
        )}

        <div className="border-border mt-12 border-t pt-8">
          <h2 className="text-muted font-mono text-[10px] tracking-[0.14em] uppercase">
            Other collections
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                href={`/categories/${item.slug}`}
                className="border-border text-forest hover:border-forest/30 inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm font-semibold transition-colors hover:bg-[#fbf9f4]"
              >
                {item.name}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            ))}
          </div>
        </div>

        <p className="text-muted mt-10 text-xs leading-5">
          All records, specifications, prices and availability states shown are illustrative demo
          data for a public portfolio showcase.
        </p>
      </section>
    </StorefrontShell>
  );
}
