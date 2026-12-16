import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy",
};

export default function PrivacyPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Showcase note"
        title="Privacy."
        description="This public showcase is designed to avoid collecting personal information."
      />
      <section className="container-editorial py-14">
        <div className="text-muted max-w-3xl space-y-5 text-[15px] leading-7">
          <p>
            <span className="text-forest font-semibold">No personal data collection.</span> This
            site has no sign-up, sign-in, checkout, contact forms, newsletter forms, or payment
            flows.
          </p>
          <p>
            <span className="text-forest font-semibold">Demo bag.</span> The demo bag is held in
            temporary in-browser state only and may reset on refresh. It is not submitted as an
            order.
          </p>
          <p>
            <span className="text-forest font-semibold">No analytics by default.</span> This
            showcase does not intentionally include tracking pixels or ad scripts.
          </p>
        </div>
      </section>
    </StorefrontShell>
  );
}
