import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";
import { categories } from "@/domain/catalog";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/materials" },
  title: "Materials",
  description:
    "A curated material library showcasing timber, boards, and finishes in a public portfolio demo.",
};

export default function MaterialsPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Material library"
        title="A study in wood, grain, and specification."
        description="Browse the curated material collections used in this showcase. Every record is illustrative demo data — designed to show how material information can be presented with clarity."
      />
      <section className="container-editorial py-12 sm:py-16">
        <div className="border-border bg-border grid gap-px border md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, i) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="group bg-ivory p-7 transition-colors hover:bg-[#ebe6da] sm:p-8"
            >
              <p className="text-muted font-mono text-[10px] tracking-[0.1em] tabular-nums">
                0{i + 1} / COLLECTION
              </p>
              <h2 className="font-display text-forest mt-4 text-3xl tracking-[-0.02em]">
                {category.name}
              </h2>
              <p className="text-muted mt-3 text-sm leading-6">{category.description}</p>
              <span className="text-forest mt-6 inline-flex items-center gap-2 text-[13px] font-semibold">
                View materials{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
        <p className="text-muted mt-8 text-xs leading-5">
          Showcase note: material properties and availability shown across the site are
          illustrative, not certified product data.
        </p>
      </section>
    </StorefrontShell>
  );
}
