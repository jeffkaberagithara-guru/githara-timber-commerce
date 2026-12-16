import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  alternates: { canonical: "/returns" },
  title: "Returns note",
};

export default function ReturnsPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Showcase note"
        title="Returns & quality."
        description="This public demo does not process orders or returns. The notes below reflect good practice for a real materials merchant."
      />
      <section className="container-editorial py-14 lg:py-16">
        <div className="text-muted max-w-3xl space-y-5 text-[15px] leading-7">
          <p>
            <span className="text-forest font-semibold">Inspection.</span> In a live operation,
            customers would check quantity, dimensions and visible condition at collection or
            delivery.
          </p>
          <p>
            <span className="text-forest font-semibold">Issues.</span> Discrepancies would be raised
            promptly with order references and evidence.
          </p>
          <p>
            <span className="text-forest font-semibold">No live returns.</span> This showcase has no
            orders, accounts, or customer-data collection.
          </p>
        </div>
      </section>
    </StorefrontShell>
  );
}
