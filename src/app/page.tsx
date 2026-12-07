import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Ruler, ShieldCheck, Truck } from "lucide-react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { ProductCard } from "@/components/commerce/product-card";
import { Button } from "@/components/ui/button";
import { categories, getFeaturedProducts } from "@/domain/catalog";

const featuredProducts = getFeaturedProducts();

const projectLinks = [
  { name: "Roofing & structure", note: "Framing, battens, treated lengths", image: "/images/demo/timber-length.svg" },
  { name: "Furniture making", note: "Hardwoods, boards, finishes", image: "/images/demo/veneer-panel.svg" },
  { name: "Cabinetry & fit-out", note: "Panels, edging, hardware", image: "/images/demo/plywood-sheet.svg" },
  { name: "Decking & exterior", note: "Exterior profiles, treatment", image: "/images/demo/decking-board.svg" },
];

const principles = [
  {
    number: "01",
    title: "Specified clearly",
    description: "Dimensions, unit, grade and treatment are surfaced before a purchase decision is made.",
    icon: Ruler,
  },
  {
    number: "02",
    title: "Stock handled honestly",
    description: "Availability states are explicit. Quote-required and low-stock items are never disguised as ready stock.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Built for real fulfilment",
    description: "Collection and delivery workflows are designed around yard operations, not generic parcel assumptions.",
    icon: Truck,
  },
];

export default function Home() {
  return (
    <StorefrontShell>
      <section className="border-b border-border bg-ivory">
        <div className="container-editorial grid min-h-[calc(100svh-7.5rem)] grid-cols-1 lg:grid-cols-12">
          <div className="relative flex flex-col justify-end border-b border-border px-0 py-10 sm:py-14 lg:col-span-5 lg:border-b-0 lg:border-r lg:py-16 lg:pr-12 xl:pr-16">
            <p className="editorial-label text-walnut flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-copper" />
              Materials / Collection 001 / Nairobi
            </p>
            <h1 className="font-display mt-8 max-w-[10ch] text-[3.25rem] leading-[0.9] tracking-[-0.035em] text-forest text-balance sm:text-[4.25rem] xl:text-[5.5rem]">
              The materials of better living.
            </h1>
            <p className="mt-7 max-w-md text-[15px] leading-7 text-muted sm:text-base">
              From carefully selected timber to beautifully crafted wood materials, find everything
              you need to build, create and transform. Specified clearly. Priced honestly.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/shop" size="lg">
                Explore the collection <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/trade" variant="secondary" size="lg">
                Request a quote
              </Button>
            </div>
            <div className="mt-12 flex items-end justify-between gap-6 border-t border-border/70 pt-6">
              <div>
                <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">Githara Timber Co.</p>
                <p className="mt-1 text-sm text-forest">Retail · Trade · Yard operations</p>
              </div>
              <p className="hidden font-mono text-[10px] tracking-[0.08em] text-muted sm:block">
                EST. NAIROBI, KE
              </p>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="grain-overlay relative h-[52svh] min-h-[340px] overflow-hidden bg-[#d8d0c2] sm:h-[60svh] lg:h-full">
              <Image
                src="/images/demo/hero-workshop.svg"
                alt="Illustrative timber workshop scene showing stacked natural wood materials in warm light"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/35 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 sm:p-8">
                <div className="max-w-xs rounded-[var(--radius-md)] border border-white/20 bg-forest/72 p-4 text-ivory backdrop-blur-sm">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-oak uppercase">Demo preview</p>
                  <p className="mt-2 text-[13px] leading-6 text-ivory/85">
                    Illustrative imagery &amp; prices. Verified Githara product data replaces this before launch.
                  </p>
                </div>
                <div className="hidden items-center gap-3 text-ivory/90 sm:flex">
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase">Scroll</span>
                  <span className="h-px w-10 bg-ivory/50" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-ivory">
        <div className="container-editorial py-16 sm:py-20 lg:py-24">
          <div className="grid gap-8 border-b border-border pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="editorial-label text-walnut">01 / Collections</p>
              <h2 className="font-display mt-4 max-w-2xl text-4xl leading-[1.0] tracking-[-0.03em] text-forest sm:text-5xl">
                Materials organised by the work they do.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="max-w-md text-[15px] leading-7 text-muted lg:ml-auto">
                Six departments, each specified with the dimensions, units and availability states that real projects depend on.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-px bg-border sm:grid-cols-2 xl:grid-cols-3">
            {categories.map((category, index) => (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className="group relative flex min-h-[220px] flex-col justify-between bg-ivory p-6 transition-colors duration-300 hover:bg-[#ebe6da] sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[11px] tabular-nums tracking-[0.08em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper" />
                </div>
                <div>
                  <h3 className="font-display text-[1.75rem] leading-tight tracking-[-0.02em] text-forest sm:text-3xl">
                    {category.name}
                  </h3>
                  <p className="mt-3 max-w-[28ch] text-sm leading-6 text-muted">{category.note}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-forest">
                    View collection
                    <span className="h-px w-5 bg-copper transition-all duration-300 group-hover:w-8" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-[#fbf9f4]">
        <div className="container-editorial py-16 sm:py-20 lg:py-24">
          <div className="flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="editorial-label text-walnut">02 / Selected materials</p>
              <h2 className="font-display mt-4 max-w-xl text-4xl leading-[1.0] tracking-[-0.03em] text-forest sm:text-5xl">
                A catalogue built around specifications.
              </h2>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-3 text-[13px] font-semibold text-forest"
            >
              View all products
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <p className="mt-6 max-w-2xl text-sm leading-6 text-muted">
            Demo records shown below. Prices, availability and dimensions are illustrative and must be verified against Githara&apos;s actual stock before commercial use.
          </p>

          <div className="mt-10 grid gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <div key={product.slug} className="flex flex-col">
                <p className="mb-3 font-mono text-[10px] tabular-nums tracking-[0.1em] text-muted">
                  REF. {String(index + 1).padStart(3, "0")}
                </p>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-forest text-ivory">
        <div className="container-editorial py-16 sm:py-20 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="editorial-label text-oak">03 / Shop by project</p>
              <h2 className="font-display mt-4 max-w-lg text-4xl leading-[1.0] tracking-[-0.03em] text-ivory sm:text-5xl">
                Start with what you&apos;re building.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-7 text-ivory/68 lg:col-span-5 lg:col-start-8">
              A practical way into the catalogue — find the right materials by the job at hand, then narrow by size, species and finish.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {projectLinks.map((project) => (
              <Link
                key={project.name}
                href="/shop"
                className="group relative overflow-hidden border border-white/10 bg-white/[0.03]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#2a3f37]">
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    className="object-cover opacity-70 transition-transform duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-85"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/20 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-2xl leading-tight tracking-[-0.01em] text-ivory">
                    {project.name}
                  </p>
                  <p className="mt-2 text-sm text-ivory/65">{project.note}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.02em] text-oak">
                    Explore <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-ivory">
        <div className="container-editorial grid gap-0 lg:grid-cols-12">
          <div className="border-b border-border py-14 lg:col-span-4 lg:border-b-0 lg:border-r lg:py-20 lg:pr-12">
            <p className="editorial-label text-walnut">04 / The Githara standard</p>
            <h2 className="font-display mt-4 max-w-xs text-4xl leading-[1.0] tracking-[-0.03em] text-forest sm:text-5xl">
              Built on material truth.
            </h2>
            <p className="mt-6 max-w-sm text-[15px] leading-7 text-muted">
              A timber merchant earns trust in the details: honest stock, clear units, and no surprises at the yard gate.
            </p>
          </div>
          <div className="lg:col-span-8 lg:py-20 lg:pl-12">
            <div className="divide-y divide-border">
              {principles.map(({ number, title, description, icon: Icon }) => (
                <div key={number} className="grid gap-4 py-8 first:pt-10 sm:grid-cols-[auto_1fr] sm:gap-6 lg:first:pt-0 lg:last:pb-0">
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-[11px] tabular-nums tracking-[0.08em] text-copper">{number}</span>
                    <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-forest">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.01em] text-forest">{title}</h3>
                    <p className="mt-2 max-w-xl text-[15px] leading-7 text-muted">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#ece7dc]">
        <div className="container-editorial grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="editorial-label text-walnut">05 / Githara Trade</p>
            <h2 className="font-display mt-4 max-w-2xl text-4xl leading-[1.0] tracking-[-0.03em] text-forest sm:text-5xl">
              For the people who build for a living.
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-7 text-muted">
              Trade accounts for approved contractors, carpenters, designers and organisations. Negotiated pricing, quotations and project lists are permission-controlled and never exposed to unapproved users.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/trade" size="lg">
                Explore Githara Trade <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Contact Githara
              </Button>
            </div>
          </div>
          <div className="border border-border bg-ivory p-7 sm:p-8 lg:col-span-5">
            <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Trade capabilities</p>
            <ul className="mt-6 space-y-4">
              {[
                "Bulk ordering & project quantities",
                "Negotiated pricing after approval",
                "Formal quotations & cutting lists",
                "Repeat orders for active sites",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 border-b border-border/70 pb-4 text-sm text-forest last:border-0 last:pb-0">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-copper" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-5 text-muted">
              Trade pricing is never shown publicly. Access is granted after review.
            </p>
          </div>
        </div>
      </section>
    </StorefrontShell>
  );
}
