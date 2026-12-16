import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact (disabled)",
  description: "This public showcase does not collect contact details or enquiries.",
  robots: { index: false, follow: false },
};

export default function ContactPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Showcase notice"
        title="Contact is disabled in this public demo."
        description="To keep this repository safe for public viewing, this showcase does not include forms, account creation, or any way to submit personal information."
        actions={
          <Button href="/about" size="lg">
            About the project
          </Button>
        }
      />
      <section className="container-editorial py-14">
        <div className="border-border max-w-2xl border bg-[#fbf9f4] p-7 sm:p-8">
          <p className="text-muted font-mono text-[10px] tracking-[0.14em] uppercase">
            Portfolio context
          </p>
          <p className="text-muted mt-3 text-[15px] leading-7">
            This site is a curated design and frontend engineering showcase by Jeff Kabera Githara.
            For the real portfolio, use the link in the footer.
          </p>
        </div>
      </section>
    </StorefrontShell>
  );
}
