import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Search", robots: { index: false, follow: false } };

export default function SearchPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Search"
        title="Find the right material."
        description="Product search will connect to the live catalogue. In this development build, browse the collection directly."
        actions={<Button href="/shop" size="lg">Browse all materials</Button>}
      />
      <section className="container-editorial py-12">
        <div className="max-w-xl border border-border bg-[#fbf9f4] p-6">
          <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Demo build</p>
          <p className="mt-3 text-sm leading-6 text-muted">Search, filtering and product discovery will be powered by the verified catalogue index in production.</p>
        </div>
      </section>
    </StorefrontShell>
  );
}
