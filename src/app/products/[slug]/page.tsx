import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Layers, Ruler, ShieldCheck } from "lucide-react";
import { ProductCard } from "@/components/commerce/product-card";
import { ProductGallery } from "@/components/commerce/product-gallery";
import { ProductPurchasePanel } from "@/components/commerce/product-purchase-panel";
import { SavedButton } from "@/components/commerce/saved-button";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  availabilityLabels,
  availabilityTones,
  getCategoryBySlug,
  getProductBySlug,
  getProductBySku,
  getRelatedProducts,
  pricingUnitLabels,
  products,
} from "@/domain/catalog";
import { formatMoney } from "@/domain/money";
import { calculateVolumeM3, formatVolumeM3 } from "@/domain/pricing";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return products.flatMap((product) => [{ slug: product.slug }, { slug: product.sku }]);
}

function resolveProduct(id: string) {
  return getProductBySlug(id) ?? getProductBySku(id);
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = resolveProduct(slug);
  if (!product) {
    return { title: "Material not found" };
  }
  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = resolveProduct(slug);
  if (!product) {
    notFound();
  }

  const category = getCategoryBySlug(product.categorySlug);
  const relatedProducts = getRelatedProducts(product.slug, 4);
  const volumePerUnit = product.size ? calculateVolumeM3(product.size, 1) : 0;

  const availabilityNote = {
    "in-stock": "Shown as demo stock for this curated showcase. Not live inventory.",
    "low-stock": "Shown as limited for this curated showcase. Not live inventory.",
    "quote-required":
      "Shown as specification-led for this curated showcase. No quotation or order is collected.",
  }[product.availability];

  const specs: Array<[string, string, boolean?]> = [
    ["SKU", product.sku, true],
    ["Collection", product.categoryName],
    ["Species / material", product.species],
    ["Grade", product.grade],
    ["Moisture content", product.moistureContent, true],
    ["Density", `${product.densityKgM3} kg/m³ (illustrative)`, true],
    ...(product.jankaHardnessN
      ? ([
          ["Janka hardness", `${product.jankaHardnessN.toLocaleString()} N (illustrative)`, true],
        ] as Array<[string, string, boolean?]>)
      : []),
    ...(volumePerUnit > 0
      ? ([["Approx. volume / piece", formatVolumeM3(volumePerUnit), true]] as Array<
          [string, string, boolean?]
        >)
      : []),
  ];

  return (
    <StorefrontShell>
      <section className="container-editorial py-6 sm:py-8">
        <nav
          aria-label="Breadcrumb"
          className="text-muted flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.1em] uppercase"
        >
          <Link href="/shop" className="hover:text-forest transition-colors">
            Shop
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden />
          <Link
            href={`/categories/${product.categorySlug}`}
            className="hover:text-forest transition-colors"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden />
          <span className="text-forest">{product.name}</span>
        </nav>
      </section>

      <section className="container-editorial grid gap-10 pb-16 lg:grid-cols-12 lg:items-start lg:gap-12 lg:pb-24">
        <div className="space-y-4 lg:col-span-7">
          <ProductGallery name={product.name} image={product.image} />
          <div className="border-border bg-border grid gap-px border sm:grid-cols-3">
            <div className="bg-ivory p-4">
              <Ruler className="text-walnut h-4 w-4" aria-hidden />
              <p className="text-forest mt-3 text-[13px] font-semibold">Unit stated</p>
              <p className="text-muted mt-1 text-xs leading-5">
                Price always shows its selling unit.
              </p>
            </div>
            <div className="bg-ivory p-4">
              <ShieldCheck className="text-walnut h-4 w-4" aria-hidden />
              <p className="text-forest mt-3 text-[13px] font-semibold">Demo honesty</p>
              <p className="text-muted mt-1 text-xs leading-5">
                Availability is labelled illustrative.
              </p>
            </div>
            <div className="bg-ivory p-4">
              <Layers className="text-walnut h-4 w-4" aria-hidden />
              <p className="text-forest mt-3 text-[13px] font-semibold">Specification-led</p>
              <p className="text-muted mt-1 text-xs leading-5">
                Finish and dimensions are confirmed per project.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 lg:pt-2">
          <div className="flex items-start justify-between gap-4">
            <p className="text-walnut font-mono text-[10px] tracking-[0.16em] uppercase">
              {product.categoryName} / Collection 001
            </p>
            <div className="flex items-center gap-2">
              <Badge tone={availabilityTones[product.availability]}>
                {availabilityLabels[product.availability]}
              </Badge>
              <SavedButton slug={product.slug} name={product.name} tone="dark" />
            </div>
          </div>
          <h1 className="font-display text-forest mt-4 text-4xl leading-[0.95] tracking-[-0.03em] sm:text-5xl">
            {product.name}
          </h1>
          <p className="text-muted mt-3 font-mono text-[11px] tracking-[0.04em]">
            {product.species}
          </p>

          <div className="border-border mt-7 flex items-end gap-3 border-b pb-7">
            <p className="font-display text-forest text-4xl leading-none tracking-[-0.02em] tabular-nums">
              {formatMoney(product.price)}
            </p>
            <p className="text-muted mb-1 text-sm">{pricingUnitLabels[product.pricingUnit]}</p>
          </div>
          <p className="text-muted mt-2 text-[11px]">Illustrative price. Not a live quotation.</p>

          <p className="text-ink/85 mt-6 text-[15px] leading-7">{product.description}</p>

          <ProductPurchasePanel product={product} />

          <dl className="border-border mt-8 border-y">
            {specs.map(([label, value, mono]) => (
              <div
                key={label}
                className="border-border/70 grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-4 border-b py-3 last:border-0"
              >
                <dt className="text-muted text-[13px]">{label}</dt>
                <dd
                  className={
                    mono ? "text-ink font-mono text-[12px] tabular-nums" : "text-ink text-[13px]"
                  }
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="border-border mt-6 border bg-[#fbf9f4] p-4">
            <p className="text-muted font-mono text-[9px] tracking-[0.14em] uppercase">
              Availability note
            </p>
            <p className="text-muted mt-2 text-sm leading-6">{availabilityNote}</p>
          </div>

          <div className="mt-8">
            <h2 className="text-muted font-mono text-[10px] tracking-[0.14em] uppercase">
              Applications
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {product.applications.map((application) => (
                <li key={application} className="text-ink/80 flex gap-2.5 text-[13px] leading-6">
                  <span className="bg-copper mt-2.5 h-1.5 w-1.5 flex-none rounded-full" />
                  {application}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <span className="text-muted font-mono text-[10px] tracking-[0.14em] uppercase">
              Available dimensions
            </span>
            <p className="text-muted mt-2 font-mono text-[11px] leading-6">
              {product.dimensionOptions.map((option) => option.label).join(" · ")}
            </p>
          </div>

          <div className="mt-6">
            <Button
              href={`/categories/${product.categorySlug}`}
              variant="tertiary"
              size="md"
              className="px-0 sm:justify-start"
            >
              Back to {category?.name ?? product.categoryName}
            </Button>
          </div>

          <p className="text-muted mt-7 text-[11px] leading-5">
            Curated showcase record. Price, availability and specifications are illustrative demo
            data. No order or personal information is collected.
          </p>
        </div>
      </section>

      {relatedProducts.length > 0 ? (
        <section className="border-border border-t bg-white py-14">
          <div className="container-shell">
            <div className="border-border flex items-end justify-between gap-4 border-b pb-4">
              <h2 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em]">
                More in the collection
              </h2>
              <Link
                href="/shop"
                className="text-forest decoration-oak/40 text-sm font-semibold underline underline-offset-4 hover:underline"
              >
                View all
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </StorefrontShell>
  );
}
