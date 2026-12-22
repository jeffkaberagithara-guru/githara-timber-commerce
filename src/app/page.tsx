import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Ruler, ShieldCheck, Sparkles } from "lucide-react";
import { CraftVideo } from "@/components/layout/craft-video";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { ProductCard } from "@/components/commerce/product-card";
import { Button } from "@/components/ui/button";
import { categories, getFeaturedProducts } from "@/domain/catalog";
import { journalArticles } from "@/domain/journal";
import { photos } from "@/lib/media";

const featured = getFeaturedProducts().slice(0, 4);

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const projectLinks = [
  {
    name: "Roofing & structure",
    note: "Framing, battens, milled lengths",
    href: "/categories/timber",
    image: photos.timber.src,
    alt: photos.timber.alt,
  },
  {
    name: "Furniture making",
    note: "Hardwoods, boards, finishes",
    href: "/categories/hardwood",
    image: photos.joinery.src,
    alt: photos.joinery.alt,
  },
  {
    name: "Cabinetry & fit-out",
    note: "Panels, veneers, exposed edges",
    href: "/categories/boards-panels",
    image: photos.cabinetry.src,
    alt: photos.cabinetry.alt,
  },
  {
    name: "Doors & interiors",
    note: "Feature doors, frames, lining",
    href: "/categories/doors-frames",
    image: photos.doors.src,
    alt: photos.doors.alt,
  },
];

const principles = [
  {
    number: "01",
    title: "Specified clearly",
    description:
      "Dimensions, selling unit, moisture and grade are surfaced together before a decision.",
    icon: Ruler,
  },
  {
    number: "02",
    title: "Material honesty",
    description:
      "Demo records are labelled. Nothing pretends to be certified stock or live inventory.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Calm by design",
    description: "A quiet, editorial interface that lets grain, tone and proportion lead.",
    icon: Sparkles,
  },
];

export default function Home() {
  return (
    <StorefrontShell>
      <section className="border-border bg-ivory border-b">
        <div className="container-editorial grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="reveal-up lg:col-span-5">
            <p className="editorial-label text-walnut flex items-center gap-3">
              <span className="bg-copper inline-block h-px w-8" />
              Githara / Material Collection 001
            </p>
            <h1 className="font-display text-forest mt-6 text-[2.6rem] leading-[0.92] tracking-[-0.04em] sm:text-6xl lg:text-[4.4rem]">
              The beauty of wood. The art of building.
            </h1>
            <p className="text-muted mt-6 max-w-md text-[15px] leading-7 sm:text-base">
              A curated material atelier for thoughtful timber, boards, doors and finishes —
              presented with the clarity and calm that good building deserves.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/shop" size="lg">
                Explore the collection <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Button>
              <Button href="/materials" variant="secondary" size="lg">
                Discover materials
              </Button>
            </div>
            <dl className="border-border mt-10 grid max-w-md grid-cols-3 gap-4 border-t pt-6">
              {[
                ["06", "Collections"],
                ["08", "Demo records"],
                ["04", "Material guides"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-muted font-mono text-[10px] tracking-[0.12em] uppercase">
                    {label}
                  </dt>
                  <dd className="font-display text-forest mt-1 text-2xl tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative lg:col-span-7">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e2d7] sm:aspect-[16/11]">
              <Image
                src={photos.hero.src}
                alt={photos.hero.alt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="from-forest/35 absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-3">
                <div className="bg-forest/70 border border-white/20 px-4 py-3 backdrop-blur-sm">
                  <p className="text-oak font-mono text-[9px] tracking-[0.16em] uppercase">
                    Material study
                  </p>
                  <p className="text-ivory mt-1 text-sm">Oak, walnut, birch, mvule</p>
                </div>
                <p className="text-ivory/70 font-mono text-[9px] tracking-[0.14em] uppercase">
                  Photography via Unsplash
                </p>
              </div>
            </div>
            <div className="border-border bg-ivory absolute right-4 -bottom-4 hidden border px-4 py-3 shadow-sm sm:block lg:-right-4">
              <p className="text-muted font-mono text-[9px] tracking-[0.14em] uppercase">
                Atelier note
              </p>
              <p className="text-forest mt-1 max-w-[15rem] text-[11px] leading-5">
                Warm light, honest grain, quiet composition.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-editorial py-16 sm:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="editorial-label text-walnut">The collections</p>
            <h2 className="font-display text-forest mt-3 max-w-2xl text-3xl leading-[1.02] tracking-[-0.03em] sm:text-4xl">
              A material library, arranged by intention.
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-forest decoration-copper/40 hover:decoration-copper inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4"
          >
            View the full catalogue <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {categories.map((category, index) => {
            const featuredSize = index === 0 || index === 3;
            return (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className={`group border-border bg-ivory relative overflow-hidden border ${featuredSize ? "lg:col-span-3" : "lg:col-span-2"}`}
              >
                <div
                  className={`relative ${featuredSize ? "aspect-[16/10]" : "aspect-[4/3]"} overflow-hidden bg-[#e8e2d7]`}
                >
                  <Image
                    src={category.image}
                    alt={`${category.name} material photograph`}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="from-forest/55 via-forest/5 absolute inset-0 bg-gradient-to-t to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <div>
                      <p className="text-ivory/70 font-mono text-[9px] tracking-[0.14em] uppercase">
                        0{index + 1} / Collection
                      </p>
                      <h3 className="font-display text-ivory mt-1 text-2xl tracking-[-0.02em]">
                        {category.name}
                      </h3>
                      <p className="text-ivory/75 mt-1 text-[12px]">{category.note}</p>
                    </div>
                    <span className="bg-ivory/10 text-ivory flex h-9 w-9 flex-none items-center justify-center rounded-full border border-white/30 backdrop-blur-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-border border-y bg-[#fbf9f4]">
        <div className="container-editorial py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="editorial-label text-walnut">Curated specimens</p>
              <h2 className="font-display text-forest mt-3 max-w-2xl text-3xl leading-[1.02] tracking-[-0.03em] sm:text-4xl">
                Considered materials. Exceptional possibilities.
              </h2>
            </div>
            <p className="text-muted max-w-sm text-sm leading-6">
              Selected records from the demonstration catalogue, each with dimension, selling unit
              and an honest demo label.
            </p>
          </div>
          <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-editorial grid gap-8 py-16 sm:py-24 lg:grid-cols-12 lg:items-stretch">
        <div className="relative min-h-[22rem] overflow-hidden bg-[#e8e2d7] lg:col-span-7">
          <Image
            src={photos.grain.src}
            alt={photos.grain.alt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
          <div className="bg-forest/70 absolute top-5 left-5 border border-white/20 px-3 py-2 backdrop-blur-sm">
            <p className="text-oak font-mono text-[9px] tracking-[0.14em] uppercase">
              Material story / Natural grain
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-center lg:col-span-5">
          <p className="editorial-label text-walnut">Grain as architecture</p>
          <h2 className="font-display text-forest mt-4 text-4xl leading-[0.98] tracking-[-0.03em] sm:text-5xl">
            Let the material set the tone.
          </h2>
          <p className="text-muted mt-5 text-[15px] leading-7">
            Grain direction, tone and edge detail do as much work as any drawing. Githara treats
            material selection as a design act: fewer species, better understood, detailed with
            care.
          </p>
          <ul className="border-border text-ink/85 mt-6 space-y-3 border-t pt-6 text-sm">
            {[
              "Read grain and figure before specifying a finish.",
              "Coordinate movement, moisture and fixing tolerances.",
              "Keep a restrained palette across a whole interior.",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="bg-copper mt-2 h-1.5 w-1.5 flex-none rounded-full" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <Button
              href="/journal/timber-in-contemporary-architecture"
              variant="secondary"
              size="md"
            >
              Open the material journal
            </Button>
          </div>
        </div>
      </section>

      <section className="border-border bg-ivory border-y">
        <div className="container-editorial py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="editorial-label text-walnut">Shop by project</p>
              <h2 className="font-display text-forest mt-3 max-w-xl text-3xl leading-[1.02] tracking-[-0.03em] sm:text-4xl">
                Start from what you&apos;re making.
              </h2>
            </div>
            <p className="text-muted max-w-sm text-sm leading-6">
              Material decisions get easier when they follow the project, not the other way around.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projectLinks.map((project) => (
              <Link
                key={project.name}
                href={project.href}
                className="group border-border hover:border-forest/30 flex items-center gap-4 border bg-[#fbf9f4] p-4 transition-colors hover:bg-white"
              >
                <div className="relative h-16 w-16 flex-none overflow-hidden bg-[#e8e2d7]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-forest text-sm font-semibold">{project.name}</h3>
                  <p className="text-muted mt-1 text-[12px] leading-5">{project.note}</p>
                </div>
                <ArrowUpRight
                  className="text-muted group-hover:text-copper ml-auto h-4 w-4 flex-none transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-editorial grid gap-6 py-16 sm:py-20 lg:grid-cols-3">
        <h2 className="sr-only">Studio principles</h2>
        {principles.map((principle) => {
          const Icon = principle.icon;
          return (
            <div key={principle.number} className="border-forest/15 border-t pt-5">
              <div className="flex items-center justify-between">
                <span className="text-muted font-mono text-[10px] tracking-[0.14em]">
                  {principle.number}
                </span>
                <Icon className="text-copper h-4 w-4" aria-hidden />
              </div>
              <h3 className="font-display text-forest mt-4 text-2xl tracking-[-0.02em]">
                {principle.title}
              </h3>
              <p className="text-muted mt-2 text-sm leading-6">{principle.description}</p>
            </div>
          );
        })}
      </section>

      <section className="border-border border-t bg-[#ece7dc]">
        <div className="container-editorial grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="editorial-label text-walnut">Craft in motion</p>
            <h2 className="font-display text-forest mt-4 text-4xl leading-[1.0] tracking-[-0.03em] sm:text-5xl">
              The work behind the material.
            </h2>
            <p className="text-muted mt-5 max-w-md text-[15px] leading-7">
              Good timber is only the beginning. The cut, the plane, the finish and the care in
              handling are what make a material ready for lasting work.
            </p>
            <p className="text-muted mt-6 font-mono text-[10px] tracking-[0.12em] uppercase">
              Video via Pexels · illustrative
            </p>
          </div>
          <div className="lg:col-span-7">
            <CraftVideo />
          </div>
        </div>
      </section>

      <section className="border-border border-t bg-[#fbf9f4]">
        <div className="container-editorial py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="editorial-label text-walnut">The material journal</p>
              <h2 className="font-display text-forest mt-3 max-w-xl text-3xl leading-[1.02] tracking-[-0.03em] sm:text-4xl">
                Notes on timber, boards and finish.
              </h2>
            </div>
            <Link
              href="/journal"
              className="text-forest decoration-copper/40 hover:decoration-copper inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4"
            >
              All guides <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {journalArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/journal/${article.slug}`}
                className="group border-border bg-ivory hover:border-forest/30 flex flex-col border transition-colors"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#e8e2d7]">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="text-muted flex items-center justify-between font-mono text-[9px] tracking-[0.12em] uppercase">
                    <span>{article.guideNumber}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-forest mt-3 text-lg leading-snug tracking-[-0.01em]">
                    {article.title}
                  </h3>
                  <p className="text-muted mt-2 line-clamp-3 text-[12px] leading-5">
                    {article.excerpt}
                  </p>
                  <span className="text-forest mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold">
                    Read guide <ArrowRight className="h-3 w-3" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest text-ivory px-4 py-20 text-center sm:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-oak font-mono text-[10px] tracking-[0.24em] uppercase">
            The Githara standard
          </p>
          <h2 className="font-display mt-5 text-4xl leading-[0.95] tracking-[-0.03em] sm:text-6xl">
            Built around materials. Made to last.
          </h2>
          <p className="text-ivory/70 mx-auto mt-5 max-w-xl text-sm leading-7 sm:text-base">
            A curated public showcase of timber, boards and finishes — designed and engineered as a
            portfolio project, not a live store.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/shop" size="lg" className="bg-ivory text-forest hover:bg-white">
              Explore the collection
            </Button>
            <Button
              href="/about"
              size="lg"
              variant="secondary"
              className="text-ivory border-white/30 hover:border-white hover:bg-white/5"
            >
              About the project
            </Button>
          </div>
        </div>
      </section>
    </StorefrontShell>
  );
}
