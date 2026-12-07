import type { Metadata } from "next";
import { ArrowRight, FileText, Layers3, ListChecks, Repeat } from "lucide-react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Githara Trade",
  description:
    "Trade purchasing for approved contractors, carpenters, designers and organisations. Demo build — trade accounts require verification before pricing or credit is enabled.",
};

const capabilities = [
  { icon: Layers3, title: "Bulk ordering", text: "Build material lists by project with quantities, units and specifications visible at every step." },
  { icon: FileText, title: "Formal quotations", text: "Request a documented quote for review. Pricing is confirmed before any order is accepted." },
  { icon: ListChecks, title: "Cutting lists", text: "Submit project requirements and dimensions for a structured quotation response." },
  { icon: Repeat, title: "Repeat ordering", text: "Reorder common material sets for active sites once your account is approved." },
];

export default function TradePage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Githara Trade"
        title="Professional purchasing, built on material truth."
        description="For approved contractors, carpenters, designers and organisations. Trade pricing, quotations and project lists are permission-controlled and only enabled after account review."
        actions={
          <>
            <Button href="/trade/apply" size="lg">Apply for trade access <ArrowRight className="h-4 w-4" /></Button>
            <Button href="/contact" variant="secondary" size="lg">Talk to Githara</Button>
          </>
        }
      />

      <section className="border-b border-border bg-ivory">
        <div className="container-editorial grid gap-px bg-border sm:grid-cols-2 xl:grid-cols-4">
          {capabilities.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-ivory p-7 sm:p-8">
              <Icon className="h-5 w-5 text-walnut" aria-hidden />
              <h2 className="mt-5 text-lg font-semibold tracking-[-0.01em] text-forest">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#ece7dc]">
        <div className="container-editorial grid gap-10 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-5">
            <p className="editorial-label text-walnut">How access works</p>
            <h2 className="font-display mt-4 text-4xl leading-[1.0] tracking-[-0.03em] text-forest">Reviewed before enabled.</h2>
          </div>
          <div className="lg:col-span-7">
            <ol className="divide-y divide-border border-y border-border">
              {[
                ["Apply", "Share your business details and the kind of materials you buy."],
                ["Review", "Githara confirms your account. No trade pricing is shown before approval."],
                ["Order with clarity", "Request quotes, build lists and place confirmed orders with agreed terms."],
              ].map(([title, text], i) => (
                <li key={title} className="grid gap-3 py-6 sm:grid-cols-[auto_1fr] sm:gap-6">
                  <span className="font-mono text-[11px] tabular-nums tracking-[0.08em] text-copper">0{i + 1}</span>
                  <div>
                    <p className="text-base font-semibold text-forest">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-xs leading-5 text-muted">
              Demo notice: trade account workflows are shown as product direction. No real accounts, credit terms or negotiated prices are active in this build.
            </p>
          </div>
        </div>
      </section>
    </StorefrontShell>
  );
}
