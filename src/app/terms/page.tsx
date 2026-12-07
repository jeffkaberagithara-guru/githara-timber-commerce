import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <StorefrontShell>
      <PageIntro eyebrow="Showcase note" title="Terms." description="This is a public portfolio showcase, not a live commercial offer." />
      <section className="container-editorial py-14">
        <div className="max-w-3xl space-y-5 text-[15px] leading-7 text-muted">
          <p><span className="font-semibold text-forest">No live transactions.</span> Prices, availability, and the demo bag are illustrative. No payment is taken and no stock is reserved.</p>
          <p><span className="font-semibold text-forest">No advice or warranty.</span> Product records and editorial notes are demo content and should not be treated as professional, structural, or commercial advice.</p>
          <p><span className="font-semibold text-forest">Ownership.</span> Brand and showcase content belong to their respective owners. The portfolio implementation is credited to Jeff Kabera Githara.</p>
        </div>
      </section>
    </StorefrontShell>
  );
}
