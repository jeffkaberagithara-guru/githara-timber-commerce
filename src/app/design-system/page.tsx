import type { Metadata } from "next";
import { ProductCard } from "@/components/commerce/product-card";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";
import { TextareaField } from "@/components/ui/textarea-field";
import { products } from "@/domain/catalog";

export const metadata: Metadata = {
  title: "Design system (internal)",
  description: "Internal, noindex reference for Githara Timber Co. interface primitives.",
  robots: { index: false, follow: false },
};

const colors = [
  ["Forest ink", "#192B25", "bg-forest"],
  ["Warm ivory", "#F3EFE6", "bg-ivory"],
  ["Walnut", "#76533E", "bg-walnut"],
  ["Natural oak", "#B9875D", "bg-oak"],
  ["Burnished copper", "#A66C50", "bg-copper"],
  ["Soft sage", "#A6AA95", "bg-sage"],
  ["Subtle surface", "#EAE5DA", "bg-subtle-surface"],
  ["Success", "#28684F", "bg-success"],
  ["Warning", "#986A29", "bg-warning"],
  ["Danger", "#A3473F", "bg-danger"],
];

export default function DesignSystemPage() {
  const sampleProduct = products[0];

  return (
    <StorefrontShell>
      <section className="border-border bg-ivory border-b">
        <div className="container-editorial py-12">
          <p className="text-walnut text-xs font-bold tracking-[0.18em] uppercase">
            Internal reference
          </p>
          <h1 className="font-display text-forest mt-3 text-4xl leading-tight tracking-[-0.02em] sm:text-5xl">
            Githara design system
          </h1>
          <p className="text-muted mt-3 max-w-2xl text-base leading-7">
            Tokens and components used in the development build. This route is noindex and is not
            part of the public storefront.
          </p>
        </div>
      </section>

      <div className="container-shell space-y-14 py-12">
        <section>
          <h2 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em]">
            Colour tokens
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {colors.map(([name, hex, className]) => (
              <div
                key={hex}
                className="border-border overflow-hidden rounded-[var(--radius-md)] border bg-white"
              >
                <div className={`h-16 w-full ${className}`} />
                <div className="p-3">
                  <p className="text-forest text-sm font-semibold">{name}</p>
                  <p className="text-muted mt-1 font-mono text-xs">{hex}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em]">
            Typography
          </h2>
          <div className="border-border mt-5 space-y-4 rounded-[var(--radius-lg)] border bg-white p-6">
            <p className="font-display text-forest text-5xl leading-none tracking-[-0.03em]">
              Display / Fraunces
            </p>
            <p className="text-ink text-xl leading-8">Body heading / Manrope semibold</p>
            <p className="text-muted text-base leading-7">
              Body copy uses Manrope with a calm line height for specification-heavy content.
            </p>
            <p className="text-forest font-mono text-sm tabular-nums">MONO / SKU GT-BRD-PLY-018</p>
            <p className="text-walnut text-xs font-bold tracking-[0.16em] uppercase">
              Eyebrow / 12px tracking 0.16em
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em]">
            Buttons
          </h2>
          <div className="border-border mt-5 flex flex-wrap items-center gap-3 rounded-[var(--radius-lg)] border bg-white p-6">
            <Button href="/shop">Primary</Button>
            <Button href="/shop" variant="secondary">
              Secondary
            </Button>
            <Button href="/shop" variant="tertiary">
              Tertiary
            </Button>
            <Button variant="danger">Danger</Button>
            <Button disabled>Disabled</Button>
            <Button href="/shop" size="md">
              Small primary
            </Button>
          </div>
        </section>

        <section>
          <h2 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em]">
            Badges
          </h2>
          <div className="border-border mt-5 flex flex-wrap gap-3 rounded-[var(--radius-lg)] border bg-white p-6">
            <Badge>Neutral</Badge>
            <Badge tone="success">In stock</Badge>
            <Badge tone="warning">Low stock</Badge>
            <Badge tone="danger">Error</Badge>
          </div>
        </section>

        <section>
          <h2 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em]">
            Form fields
          </h2>
          <div className="border-border mt-5 grid gap-5 rounded-[var(--radius-lg)] border bg-white p-6 md:grid-cols-2">
            <Field label="Default field" name="demo-default" placeholder="Enter a value" />
            <Field
              label="Field with hint"
              name="demo-hint"
              placeholder="0712 345 678"
              hint="Hints explain the expected format."
            />
            <Field
              label="Field with error"
              name="demo-error"
              defaultValue="07"
              error="Enter a Kenyan mobile number."
            />
            <SelectField label="Select field" name="demo-select" defaultValue="collection">
              <option value="collection">Collection from the yard</option>
              <option value="delivery-quote">Request a delivery quote</option>
            </SelectField>
            <div className="md:col-span-2">
              <TextareaField
                label="Textarea field"
                name="demo-textarea"
                rows={3}
                placeholder="Project notes"
                hint="Use for longer context such as delivery instructions."
              />
            </div>
          </div>
        </section>

        <section>
          <h2 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em]">
            Product card
          </h2>
          <p className="text-muted mt-2 text-sm leading-6">
            Uses a fictional demo record. The add-to-cart control is wired to the server action.
          </p>
          <div className="mt-5 max-w-sm">
            <ProductCard product={sampleProduct} />
          </div>
        </section>
      </div>
    </StorefrontShell>
  );
}
