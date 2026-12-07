import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = { title: "Delivery & collection" };

export default function DeliveryPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Information"
        title="Delivery & collection."
        description="Delivery is quoted by location, load and site access. Collection is arranged from the Githara yard once an order is confirmed."
      />
      <section className="container-editorial py-14 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 text-[15px] leading-7 text-muted lg:col-span-7">
            <p><span className="font-semibold text-forest">Collection.</span> Available after order confirmation. Yard location and hours will be published with verified business details.</p>
            <p><span className="font-semibold text-forest">Delivery.</span> Quoted separately based on distance, load size, handling and site access. We do not invent delivery fees at checkout.</p>
            <p><span className="font-semibold text-forest">Lead times.</span> Stock and lead times are confirmed per order. Quote-required items are never treated as immediately available.</p>
          </div>
          <div className="border border-border bg-[#fbf9f4] p-6 lg:col-span-4 lg:col-start-9">
            <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Demo note</p>
            <p className="mt-3 text-sm leading-6 text-muted">This is a development build. Final delivery policy, coverage areas and rates will be confirmed by Githara.</p>
          </div>
        </div>
      </section>
    </StorefrontShell>
  );
}
