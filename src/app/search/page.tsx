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
        description="A full local search experience can be layered onto this curated catalogue. For now, browse the collection by department and product detail."
        actions={<Button href="/shop" size="lg">Browse all materials</Button>}
      />
      <section className="container-editorial py-12">
        <div className="max-w-xl border border-border bg-[#fbf9f4] p-6">
          <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Public showcase</p>
          <p className="mt-3 text-sm leading-6 text-muted">This demo uses a small curated local dataset. No external search service or user data is involved.</p>
        </div>
      </section>
    </StorefrontShell>
  );
}
