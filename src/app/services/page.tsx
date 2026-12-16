import type { Metadata } from "next";
import { Ruler, Scissors, Truck, TreePine } from "lucide-react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services concept",
  description:
    "A showcase concept for timber services. No service requests or personal details are collected in this public demo.",
};

const services = [
  {
    icon: Scissors,
    title: "Cutting & preparation",
    text: "A production service could support cut-to-size work with confirmed tolerances and yield.",
  },
  {
    icon: Ruler,
    title: "Material guidance",
    text: "Selecting species, boards and dimensions should be based on application and constraints.",
  },
  {
    icon: Truck,
    title: "Delivery coordination",
    text: "Real delivery would be confirmed by location, load and access — never guessed in a demo.",
  },
  {
    icon: TreePine,
    title: "Sourcing",
    text: "Special specifications can be sourced with clear lead times and documented alternatives.",
  },
];

export default function ServicesPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Services concept"
        title="Practical support, shown as a concept."
        description="This page illustrates how services could be presented in a live product. This public showcase does not accept requests or collect personal information."
        actions={
          <Button href="/shop" size="lg">
            Browse materials
          </Button>
        }
      />
      <section className="border-border border-b">
        <div className="container-editorial bg-border grid gap-px sm:grid-cols-2">
          {services.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-ivory p-8 sm:p-10">
              <Icon className="text-walnut h-5 w-5" aria-hidden />
              <h2 className="font-display text-forest mt-5 text-2xl tracking-[-0.02em]">{title}</h2>
              <p className="text-muted mt-3 max-w-md text-[15px] leading-7">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container-editorial py-12">
        <p className="text-muted max-w-2xl text-sm leading-6">
          Showcase note: service availability, pricing and lead times would be confirmed by the
          business in a live system. No enquiries are collected here.
        </p>
      </section>
    </StorefrontShell>
  );
}
