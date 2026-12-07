import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = { title: "Returns & quality" };

export default function ReturnsPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Information"
        title="Returns & quality."
        description="Material issues should be raised promptly with order details and photos where relevant. Final returns terms will be published by Githara before commercial launch."
      />
      <section className="container-editorial py-14 lg:py-16">
        <div className="max-w-3xl space-y-5 text-[15px] leading-7 text-muted">
          <p><span className="font-semibold text-forest">Inspection.</span> Check quantities, dimensions and visible condition at collection or delivery where possible.</p>
          <p><span className="font-semibold text-forest">Issues.</span> Report discrepancies quickly with your order reference. Resolution depends on the product type and confirmed condition.</p>
          <p><span className="font-semibold text-forest">Custom/cut items.</span> Cut, treated or specially sourced materials may have different terms, confirmed at quotation.</p>
          <p className="border border-border bg-[#fbf9f4] p-5 text-sm leading-6">Demo note: no live orders or returns are processed in this build.</p>
        </div>
      </section>
    </StorefrontShell>
  );
}
