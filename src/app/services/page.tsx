import type { Metadata } from "next";
import { Ruler, Scissors, Truck, TreePine } from "lucide-react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services",
  description: "Cutting, sourcing, delivery coordination and material guidance from Githara Timber Co. Services confirmed before work begins.",
};

const services = [
  { icon: Scissors, title: "Cutting & preparation", text: "Cut-to-size support where practical. Measurements, tolerances and yield are confirmed before cutting." },
  { icon: Ruler, title: "Material guidance", text: "Help choosing species, board types and dimensions based on the job, not guesswork." },
  { icon: Truck, title: "Delivery coordination", text: "Delivery is quoted by location, load and access. No fee is invented at checkout." },
  { icon: TreePine, title: "Sourcing", text: "When a specification isn't on hand, we can confirm availability, lead time and alternatives." },
];

export default function ServicesPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Services"
        title="Practical support, clearly confirmed."
        description="Services are scoped and quoted before work begins. We don't promise what the material, schedule or site can't support."
        actions={<Button href="/contact" size="lg">Discuss a requirement</Button>}
      />
      <section className="border-b border-border">
        <div className="container-editorial grid gap-px bg-border sm:grid-cols-2">
          {services.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-ivory p-8 sm:p-10">
              <Icon className="h-5 w-5 text-walnut" aria-hidden />
              <h2 className="mt-5 font-display text-2xl tracking-[-0.02em] text-forest">{title}</h2>
              <p className="mt-3 max-w-md text-[15px] leading-7 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container-editorial py-12">
        <p className="max-w-2xl text-sm leading-6 text-muted">
          Demo note: service availability, pricing and lead times are confirmed by Githara directly. This page describes intended service direction, not live offers.
        </p>
      </section>
    </StorefrontShell>
  );
}
