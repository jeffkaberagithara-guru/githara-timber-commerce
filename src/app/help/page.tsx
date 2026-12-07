import type { Metadata } from "next";
import Link from "next/link";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = { title: "Help centre" };

const faqs = [
  ["Are the prices live?", "No. Prices in this development build are illustrative demo data and must be verified before commercial use."],
  ["Do you deliver?", "Delivery can be arranged by quote depending on location, load and access. No delivery fee is calculated automatically."],
  ["Can I buy in bulk?", "Yes — trade and bulk enquiries are handled through Githara Trade after review."],
  ["Is payment enabled?", "No. This build does not take payments or reserve stock."],
];

export default function HelpPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Information"
        title="Help centre."
        description="Straight answers about ordering, delivery, trade access and how this demo build behaves."
      />
      <section className="container-editorial py-14 lg:py-16">
        <div className="max-w-3xl divide-y divide-border border-y border-border">
          {faqs.map(([q, a]) => (
            <div key={q} className="py-6">
              <h2 className="text-base font-semibold text-forest">{q}</h2>
              <p className="mt-2 text-[15px] leading-7 text-muted">{a}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">Need more help? <Link href="/contact" className="font-semibold text-forest underline decoration-copper/40 underline-offset-4">Contact Githara</Link>.</p>
      </section>
    </StorefrontShell>
  );
}
