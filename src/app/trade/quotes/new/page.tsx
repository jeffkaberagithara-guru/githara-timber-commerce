import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Request a quote", robots: { index: false, follow: false } };

export default function NewQuotePage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Githara Trade"
        title="Request a quote."
        description="Quote requests will capture materials, quantities, dimensions and delivery context for review. This demo build records no live requests."
        actions={<Button href="/shop" variant="secondary" size="lg">Browse materials</Button>}
      />
      <section className="container-editorial py-14">
        <div className="max-w-2xl border border-border bg-[#fbf9f4] p-7 sm:p-8">
          <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Demo build</p>
          <p className="mt-3 text-[15px] leading-7 text-muted">In production, this flow will support line items, cutting lists, attachments and delivery/collection preferences. For now, use the cart checkout demo to record a sample quote request.</p>
          <div className="mt-7"><Button href="/cart" size="lg">Go to cart</Button></div>
        </div>
      </section>
    </StorefrontShell>
  );
}
