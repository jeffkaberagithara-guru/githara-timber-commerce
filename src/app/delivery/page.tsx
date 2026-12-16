import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  alternates: { canonical: "/delivery" },
  title: "Delivery & collection note",
};

export default function DeliveryPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Showcase note"
        title="Delivery & collection."
        description="This public demo does not accept orders. The notes below explain how a real merchant would handle fulfilment with clarity."
      />
      <section className="container-editorial py-14 lg:py-16">
        <div className="text-muted max-w-3xl space-y-5 text-[15px] leading-7">
          <p>
            <span className="text-forest font-semibold">Collection.</span> In a live system,
            collection would be arranged after order confirmation with clear yard details.
          </p>
          <p>
            <span className="text-forest font-semibold">Delivery.</span> Delivery would be confirmed
            by location, load and access — never invented or charged here.
          </p>
          <p>
            <span className="text-forest font-semibold">No live fulfilment.</span> This showcase
            collects no addresses and creates no delivery requests.
          </p>
        </div>
      </section>
    </StorefrontShell>
  );
}
