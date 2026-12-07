import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  title: "About",
  description: "About the Githara Timber Co. public showcase — a curated design and frontend engineering portfolio project by Jeff Kabera Githara.",
};

export default function AboutPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="About Githara"
        title="Materials for things that last."
        description="Githara Timber Co. is presented here as a curated public showcase — a design and frontend engineering project that explores how a premium timber merchant could feel on the web."
      />
      <section className="container-editorial grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <p className="editorial-label text-walnut">The standard</p>
          <h2 className="font-display mt-4 text-4xl leading-[1.0] tracking-[-0.03em] text-forest">A merchant you can trust at the detail level.</h2>
        </div>
        <div className="space-y-5 text-[15px] leading-7 text-muted lg:col-span-6 lg:col-start-7">
          <p>Timber buying goes wrong in the details — the wrong unit, an unclear grade, a size that doesn&apos;t match the job, stock that was never actually available. The Githara concept is designed around removing that friction.</p>
          <p>This showcase demonstrates product thinking, visual design, and implementation: clear specifications, honest availability states, calm composition, and a responsive interface built with real code.</p>
          <div className="border border-border bg-[#fbf9f4] p-5">
            <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Public showcase notice</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              This is not a live store. No accounts, checkout, payments, order submission, or personal-data collection are enabled. Prices and records are illustrative demo data.
            </p>
          </div>
          <p className="text-sm text-forest">
            Concept &amp; engineering by Jeff Kabera Githara.
          </p>
        </div>
      </section>
    </StorefrontShell>
  );
}
