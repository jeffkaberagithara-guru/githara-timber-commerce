import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Ruler, ShieldCheck, Truck } from "lucide-react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { ProductCard } from "@/components/commerce/product-card";
import { Button } from "@/components/ui/button";
import { categories, getFeaturedProducts } from "@/domain/catalog";

const values = [
  {
    title: "Specified clearly",
    description: "Dimensions, unit, grade and treatment are surfaced before purchase decisions.",
    icon: Ruler,
  },
  {
    title: "Stock handled honestly",
    description:
      "Availability states are explicit. Quote-required and low-stock items are never disguised as ready stock.",
    icon: ShieldCheck,
  },
  {
    title: "Built for real fulfilment",
    description:
      "Collection and delivery workflows are designed around yard operations, not generic parcel assumptions.",
    icon: Truck,
  },
];

const featuredProducts = getFeaturedProducts();

export default function Home() {
  return (
    <StorefrontShell>
      <section className="border-border bg-ivory border-b">
        <div className="container-editorial grid gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:py-24">
          <div className="max-w-3xl">
            <p className="text-walnut text-xs font-bold tracking-[0.18em] uppercase">
              Nairobi, Kenya
            </p>
            <h1 className="font-display text-forest mt-5 max-w-4xl text-[2.75rem] leading-[0.95] tracking-[-0.03em] text-balance sm:text-6xl xl:text-7xl">
              Materials for things that last.
            </h1>
            <p className="text-muted mt-6 max-w-2xl text-lg leading-8 sm:text-xl">
              Githara Timber Co. is a premium timber and wood-materials merchant for retail buyers,
              trade professionals and physical yard operations. This development build demonstrates
              the product direction with clearly labelled illustrative data.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/shop" size="lg">
                Explore the collection <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/trade" variant="secondary" size="lg">
                Request trade access
              </Button>
            </div>
          </div>
          <div className="border-border bg-subtle-surface relative overflow-hidden rounded-[var(--radius-xl)] border">
            <Image
              src="/images/demo/hero-workshop.svg"
              alt="Illustrative timber workshop scene with stacked wood materials"
              width={1200}
              height={900}
              priority
              className="h-full min-h-[320px] w-full object-cover"
            />
            <div className="absolute right-4 bottom-4 left-4 rounded-[var(--radius-lg)] border border-white/50 bg-white/88 p-4 backdrop-blur">
              <p className="text-walnut text-xs font-bold tracking-[0.08em] uppercase">
                Illustrative preview
              </p>
              <p className="text-forest mt-1 text-sm leading-6">
                Product photography, prices and stock levels are demo placeholders until verified
                Githara data is configured.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="container-shell py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-walnut text-xs font-bold tracking-[0.16em] uppercase">Departments</p>
          <h2 className="font-display text-forest mt-3 text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
            Materials organised by the work they do.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="group border-border hover:border-oak/40 rounded-[var(--radius-lg)] border bg-white p-6 transition-colors hover:bg-[#fcfbf8]"
            >
              <p className="text-muted font-mono text-xs tabular-nums">Department</p>
              <h3 className="text-forest mt-3 text-xl font-bold">{category.name}</h3>
              <p className="text-muted mt-2 text-sm leading-6">{category.note}</p>
              <span className="text-forest mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                View category <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="border-border border-y bg-white py-16 sm:py-20">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="text-walnut text-xs font-bold tracking-[0.16em] uppercase">
              Featured products
            </p>
            <h2 className="font-display text-forest mt-3 text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
              A catalogue built around specifications.
            </h2>
            <p className="text-muted mt-4 text-base leading-7">
              Demo records below show unit pricing, dimensions and availability. They are
              illustrative and not live inventory.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>
      <section className="container-shell grid gap-6 py-16 sm:py-20 lg:grid-cols-3">
        {values.map(({ title, description, icon: Icon }) => (
          <article
            key={title}
            className="border-border rounded-[var(--radius-lg)] border bg-[#fbfaf6] p-6"
          >
            <div className="bg-forest text-ivory inline-flex h-11 w-11 items-center justify-center rounded-full">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="text-forest mt-5 text-xl font-bold">{title}</h3>
            <p className="text-muted mt-2 text-sm leading-6">{description}</p>
          </article>
        ))}
      </section>
      <section className="container-shell pb-20">
        <div className="bg-forest text-ivory grid gap-6 overflow-hidden rounded-[var(--radius-xl)] lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="p-8 sm:p-10">
            <p className="text-oak text-xs font-bold tracking-[0.16em] uppercase">Githara Trade</p>
            <h2 className="font-display mt-3 max-w-3xl text-3xl leading-tight tracking-[-0.02em] sm:text-4xl">
              Professional purchasing, without losing product truth.
            </h2>
            <p className="text-ivory/78 mt-4 max-w-2xl text-sm leading-7 sm:text-base">
              Trade accounts are designed for approved contractors, carpenters, designers and
              organisations. Negotiated pricing, quotations and project lists are
              permission-controlled and never exposed to unapproved users.
            </p>
          </div>
          <div className="flex flex-col gap-3 p-8 pt-0 sm:p-10 sm:pt-0 lg:pt-10 lg:pl-0">
            <Button href="/trade/apply" className="bg-ivory text-forest hover:bg-white">
              Apply for trade access
            </Button>
            <Button
              href="/contact"
              variant="secondary"
              className="border-ivory/30 text-ivory hover:bg-white/10"
            >
              Contact Githara
            </Button>
          </div>
        </div>
      </section>
    </StorefrontShell>
  );
}
