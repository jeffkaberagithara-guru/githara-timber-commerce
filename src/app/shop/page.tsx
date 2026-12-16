import type { Metadata } from "next";
import { Suspense } from "react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { ShopView } from "@/components/commerce/shop-view";

export const metadata: Metadata = {
  alternates: { canonical: "/shop" },
  title: "Shop timber, boards and finishes",
  description:
    "Browse the Githara showcase catalogue of timber, boards, joinery, decking and finishes. Curated illustrative records only.",
};

export default function ShopPage() {
  return (
    <StorefrontShell>
      <section className="border-border bg-ivory border-b">
        <div className="container-editorial grid gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:items-end lg:py-20">
          <div className="lg:col-span-7">
            <p className="editorial-label text-walnut flex items-center gap-3">
              <span className="bg-copper inline-block h-px w-8" />
              The Collection
            </p>
            <h1 className="font-display text-forest mt-5 max-w-3xl text-4xl leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              Timber, boards &amp; finishes, specified clearly.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-muted max-w-md text-[15px] leading-7 lg:ml-auto">
              Every material is presented with its dimensions, selling unit and availability state.
              Records shown are curated illustrative demo data for this public showcase.
            </p>
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="container-editorial text-muted py-16 text-sm">Loading catalogue…</div>
        }
      >
        <ShopView />
      </Suspense>
    </StorefrontShell>
  );
}
