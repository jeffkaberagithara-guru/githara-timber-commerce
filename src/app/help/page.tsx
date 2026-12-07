import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = { title: "Help" };

const faqs = [
  ["Is this a real store?", "No. This is a public portfolio showcase. You can browse materials and use a temporary demo bag, but no orders or payments happen."],
  ["Do you collect my details?", "No. There are no account, checkout, contact, or newsletter forms."],
  ["Are the prices real?", "No. Prices and availability are illustrative demo data."],
  ["Can I buy these materials here?", "Not through this showcase. This site demonstrates design and frontend implementation only."],
];

export default function HelpPage() {
  return (
    <StorefrontShell>
      <PageIntro eyebrow="Showcase note" title="Help." description="Quick answers about how this public demo behaves." />
      <section className="container-editorial py-14 lg:py-16">
        <div className="max-w-3xl divide-y divide-border border-y border-border">
          {faqs.map(([q, a]) => (
            <div key={q} className="py-6">
              <h2 className="text-base font-semibold text-forest">{q}</h2>
              <p className="mt-2 text-[15px] leading-7 text-muted">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </StorefrontShell>
  );
}
