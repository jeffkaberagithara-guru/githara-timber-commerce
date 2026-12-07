import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Apply for trade access", robots: { index: false, follow: false } };

export default function TradeApplyPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Githara Trade"
        title="Apply for trade access."
        description="Trade applications will be reviewed by Githara before any pricing or account terms are enabled. This demo build does not accept live applications."
      />
      <section className="container-editorial py-14 sm:py-16">
        <div className="max-w-2xl border border-border bg-[#fbf9f4] p-7 sm:p-8">
          <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Demo build</p>
          <h2 className="font-display mt-3 text-3xl tracking-[-0.02em] text-forest">Application form coming with the live system.</h2>
          <p className="mt-4 text-[15px] leading-7 text-muted">
            In production, this page will collect business details, project type, material needs and contact information for review. No data is collected in this development build.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg">Contact Githara</Button>
            <Button href="/trade" variant="secondary" size="lg">Back to Trade</Button>
          </div>
        </div>
      </section>
    </StorefrontShell>
  );
}
