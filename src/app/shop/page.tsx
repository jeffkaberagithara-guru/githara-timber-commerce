import type { Metadata } from "next";
import { Suspense } from "react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { ShopView } from "@/components/commerce/shop-view";

export const metadata: Metadata = {
  title: "Shop timber, boards and finishes",
  description:
    "Browse the Githara showcase catalogue of timber, boards, joinery, decking and finishes. Curated illustrative records only.",
};

export default function ShopPage() {
  return (
    <StorefrontShell>
      <section className="border-b border-border bg-ivory">
        <div className="container-editorial grid gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:items-end lg:py-20">
          <div className="lg:col-span-7">
            <p className="editorial-label flex items-center gap-3 text-walnut">
              <span className="inline-block h-px w-8 bg-copper" />
              The Collection
            </p>
            <h1 className="font-display mt-5 max-w-3xl text-4xl leading-[0.95] tracking-[-0.03em] text-forest sm:text-5xl lg:text-6xl">
              Timber, boards &amp; finishes, specified clearly.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-md text-[15px] leading-7 text-muted lg:ml-auto">
              Every material is presented with its dimensions, selling unit and availability state.
              Records shown are curated illustrative demo data for this public showcase.
            </p>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="container-editorial py-16 text-sm text-muted">Loading catalogue…</div>}>
        <ShopView />
      </Suspense>
    </StorefrontShell>
  );
}
