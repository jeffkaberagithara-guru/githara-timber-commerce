import type { Metadata } from "next";
import { ArrowRight, FileText, Layers3, ListChecks, Repeat } from "lucide-react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  alternates: { canonical: "/trade" },
  title: "Trade concept",
  description:
    "A showcase concept for professional material sourcing. No trade accounts, registrations, or quote submissions are collected in this public demo.",
};

const capabilities = [
  {
    icon: Layers3,
    title: "Bulk material lists",
    text: "A future trade view can organise project quantities, units and specifications in one place.",
  },
  {
    icon: FileText,
    title: "Specification clarity",
    text: "Clear dimensions, units and material notes reduce costly ordering mistakes.",
  },
  {
    icon: ListChecks,
    title: "Cutting-list planning",
    text: "Structured line items make it easier to plan yields and compare options.",
  },
  {
    icon: Repeat,
    title: "Repeat project sets",
    text: "Common material combinations can be reused across similar project types.",
  },
];

export default function TradePage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Trade concept"
        title="Professional sourcing, presented as a concept."
        description="This page previews how Githara could serve contractors, carpenters and designers. It is a design showcase only — no accounts, no registration, and no quote or personal details are collected."
        actions={
          <>
            <Button href="/shop" size="lg">
              Explore materials <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/projects" variant="secondary" size="lg">
              View project guides
            </Button>
          </>
        }
      />

      <section className="border-border bg-ivory border-b">
        <div className="container-editorial bg-border grid gap-px sm:grid-cols-2 xl:grid-cols-4">
          {capabilities.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-ivory p-7 sm:p-8">
              <Icon className="text-walnut h-5 w-5" aria-hidden />
              <h2 className="text-forest mt-5 text-lg font-semibold tracking-[-0.01em]">{title}</h2>
              <p className="text-muted mt-2 text-sm leading-6">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#ece7dc]">
        <div className="container-editorial grid gap-10 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-5">
            <p className="editorial-label text-walnut">Showcase note</p>
            <h2 className="font-display text-forest mt-4 text-4xl leading-[1.0] tracking-[-0.03em]">
              Designed for clarity, not transactions.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <div className="border-border bg-ivory border p-7 sm:p-8">
              <p className="text-muted text-[15px] leading-7">
                In a live product, trade workflows would require verified business systems and
                careful handling of customer data. This public repository intentionally excludes
                accounts, checkout, payments, and data collection.
              </p>
              <p className="text-forest mt-5 text-sm leading-6">
                What you can do here: browse curated materials, compare specifications, and explore
                the interface.
              </p>
            </div>
          </div>
        </div>
      </section>
    </StorefrontShell>
  );
}
