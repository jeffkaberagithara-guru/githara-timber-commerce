import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <StorefrontShell>
      <PageIntro eyebrow="Information" title="Privacy." description="This development build does not run live customer accounts or payment processing. A full privacy notice will be published before launch." />
      <section className="container-editorial py-14">
        <div className="max-w-3xl space-y-5 text-[15px] leading-7 text-muted">
          <p><span className="font-semibold text-forest">Demo data only.</span> Do not submit real personal, payment or business-sensitive information into demo forms.</p>
          <p><span className="font-semibold text-forest">Cookies.</span> This build uses a minimal cart cookie to hold demo cart lines. No advertising trackers are intentionally configured.</p>
          <p><span className="font-semibold text-forest">Production.</span> The live service will publish a complete privacy notice covering data collected, lawful basis, retention and contact details.</p>
        </div>
      </section>
    </StorefrontShell>
  );
}
