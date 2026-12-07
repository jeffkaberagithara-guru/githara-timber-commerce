import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Account", robots: { index: false, follow: false } };

export default function AccountPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Account"
        title="Your Githara account."
        description="Customer and trade accounts will be available when authentication and permissions are enabled. No accounts are active in this demo build."
        actions={<Button href="/trade" variant="secondary" size="lg">Explore Githara Trade</Button>}
      />
      <section className="container-editorial py-12">
        <div className="max-w-xl border border-border bg-[#fbf9f4] p-6">
          <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Not enabled</p>
          <p className="mt-3 text-sm leading-6 text-muted">Sign-in, order history, saved lists and trade pricing are planned behind verified identity and role-based access.</p>
        </div>
      </section>
    </StorefrontShell>
  );
}
