import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Githara Timber Co. for product enquiries, quotations and trade access. Contact details shown are placeholders until confirmed.",
};

export default function ContactPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Contact"
        title="Let's talk materials."
        description="Product enquiries, quotations, trade access and delivery coordination. Final contact details and yard location will be confirmed before launch."
      />
      <section className="container-editorial grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className="space-y-8 lg:col-span-5">
          {[
            { icon: Phone, label: "Phone", value: "To be confirmed", note: "Kenyan business number will be published at launch." },
            { icon: Mail, label: "Email", value: "To be confirmed", note: "Business email will be published at launch." },
            { icon: MapPin, label: "Yard & showroom", value: "Nairobi, Kenya", note: "Exact location and opening hours to be confirmed." },
          ].map(({ icon: Icon, label, value, note }) => (
            <div key={label} className="flex gap-4 border-b border-border pb-6 last:border-0">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-white text-forest">
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">{label}</p>
                <p className="mt-1 text-base font-semibold text-forest">{value}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{note}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="border border-border bg-[#fbf9f4] p-7 sm:p-8 lg:col-span-6 lg:col-start-7">
          <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Enquiry note</p>
          <h2 className="font-display mt-3 text-3xl tracking-[-0.02em] text-forest">A contact form will be connected here.</h2>
          <p className="mt-4 text-[15px] leading-7 text-muted">
            This development build does not send messages. In production, enquiries will be routed to Githara with the product, quantity and project context attached.
          </p>
          <p className="mt-6 border-t border-border pt-5 text-xs leading-5 text-muted">
            Do not include payment details in any enquiry. Payment integration is only enabled after verified configuration.
          </p>
        </div>
      </section>
    </StorefrontShell>
  );
}
