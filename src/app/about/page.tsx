import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  title: "About",
  description: "Githara Timber Co. supplies premium timber and wood materials for retail, trade and yard operations in Nairobi, Kenya.",
};

export default function AboutPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="About Githara"
        title="Materials for things that last."
        description="Githara Timber Co. is a Nairobi timber and wood-materials merchant built around a simple standard: specify clearly, handle stock honestly, and supply materials people can build with confidence."
      />
      <section className="container-editorial grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <p className="editorial-label text-walnut">The standard</p>
          <h2 className="font-display mt-4 text-4xl leading-[1.0] tracking-[-0.03em] text-forest">A merchant you can trust at the detail level.</h2>
        </div>
        <div className="space-y-5 text-[15px] leading-7 text-muted lg:col-span-6 lg:col-start-7">
          <p>Timber buying goes wrong in the details — the wrong unit, an unclear grade, a size that doesn&apos;t match the job, stock that was never actually available. Githara is designed to remove that friction.</p>
          <p>We serve retail buyers, contractors, furniture makers and interior specialists with materials that are described honestly and priced with their selling unit made visible.</p>
          <p className="border-l-2 border-copper/40 pl-5 text-forest">
            This website is a development build. Business details, product records and imagery shown as demo will be replaced with verified Githara information before commercial use.
          </p>
        </div>
      </section>
    </StorefrontShell>
  );
}
