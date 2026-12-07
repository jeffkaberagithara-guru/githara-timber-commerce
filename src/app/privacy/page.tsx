import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <StorefrontShell>
      <PageIntro eyebrow="Showcase note" title="Privacy." description="This public showcase is designed to avoid collecting personal information." />
      <section className="container-editorial py-14">
        <div className="max-w-3xl space-y-5 text-[15px] leading-7 text-muted">
          <p><span className="font-semibold text-forest">No personal data collection.</span> This site has no sign-up, sign-in, checkout, contact forms, newsletter forms, or payment flows.</p>
          <p><span className="font-semibold text-forest">Demo bag.</span> The demo bag is held in temporary in-browser state only and may reset on refresh. It is not submitted as an order.</p>
          <p><span className="font-semibold text-forest">No analytics by default.</span> This showcase does not intentionally include tracking pixels or ad scripts.</p>
        </div>
      </section>
    </StorefrontShell>
  );
}
