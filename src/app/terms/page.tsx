import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <StorefrontShell>
      <PageIntro eyebrow="Information" title="Terms." description="This development build is for demonstration and evaluation. It is not a live offer to sell goods. Final commercial terms will be published by Githara before launch." />
      <section className="container-editorial py-14">
        <div className="max-w-3xl space-y-5 text-[15px] leading-7 text-muted">
          <p><span className="font-semibold text-forest">No live transactions.</span> Prices, availability and checkout in this build are illustrative. No payment is taken and no stock is reserved.</p>
          <p><span className="font-semibold text-forest">Quotes.</span> Quote-required items and delivery requests require confirmation from Githara before any order is accepted.</p>
          <p><span className="font-semibold text-forest">Accuracy.</span> Product records are demo data and may not reflect actual Githara stock, dimensions or pricing.</p>
        </div>
      </section>
    </StorefrontShell>
  );
}
