import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";
import { categories } from "@/domain/catalog";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Materials",
  description: "A curated material library showcasing timber, boards, and finishes in a public portfolio demo.",
};

export default function MaterialsPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Material library"
        title="A study in wood, grain, and specification."
        description="Browse the curated material departments used in this showcase. Every record is illustrative demo data — designed to show how material information can be presented with clarity."
      />
      <section className="container-editorial py-12 sm:py-16">
        <div className="grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, i) => (
            <Link key={category.slug} href={`/categories/${category.slug}`} className="group bg-ivory p-7 transition-colors hover:bg-[#ebe6da] sm:p-8">
              <p className="font-mono text-[10px] tabular-nums tracking-[0.1em] text-muted">0{i + 1} / DEPARTMENT</p>
              <h2 className="font-display mt-4 text-3xl tracking-[-0.02em] text-forest">{category.name}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{category.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-forest">
                View materials <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-xs leading-5 text-muted">Showcase note: material properties and availability shown across the site are illustrative, not certified product data.</p>
      </section>
    </StorefrontShell>
  );
}
