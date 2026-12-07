import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = { title: "Returns note" };

export default function ReturnsPage() {
  return (
    <StorefrontShell>
      <PageIntro eyebrow="Showcase note" title="Returns & quality." description="This public demo does not process orders or returns. The notes below reflect good practice for a real materials merchant." />
      <section className="container-editorial py-14 lg:py-16">
        <div className="max-w-3xl space-y-5 text-[15px] leading-7 text-muted">
          <p><span className="font-semibold text-forest">Inspection.</span> In a live operation, customers would check quantity, dimensions and visible condition at collection or delivery.</p>
          <p><span className="font-semibold text-forest">Issues.</span> Discrepancies would be raised promptly with order references and evidence.</p>
          <p><span className="font-semibold text-forest">No live returns.</span> This showcase has no orders, accounts, or customer-data collection.</p>
        </div>
      </section>
    </StorefrontShell>
  );
}
