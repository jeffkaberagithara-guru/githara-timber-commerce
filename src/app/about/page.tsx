import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About the showcase",
  description:
    "About the Githara Timber Co. public showcase — a curated design and frontend engineering portfolio project by Jeff Kabera Githara.",
};

const facts = [
  ["Concept", "A premium timber atelier, presented as a public portfolio showcase."],
  ["Scope", "Material discovery, specification detail and saved-selection interaction."],
  ["Honesty", "Illustrative prices, stock and technical values, clearly labelled."],
  ["Privacy", "No accounts, checkout, payments or personal-data collection."],
];

export default function AboutPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="About the showcase"
        title="Materials for things that last."
        description="Githara Timber Co. is a curated public showcase — a design and frontend engineering project exploring how a premium timber merchant could feel on the web."
        actions={
          <>
            <Button href="/shop">Explore the collection</Button>
            <Button href="/journal" variant="secondary">
              Read the journal
            </Button>
          </>
        }
      />

      <section className="container-editorial grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <p className="editorial-label text-walnut">The standard</p>
          <h2 className="font-display text-forest mt-4 text-4xl leading-[1.0] tracking-[-0.03em]">
            A merchant you can trust at the detail level.
          </h2>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden bg-[#e8e2d7]">
            <Image
              src={photos.interior.src}
              alt={photos.interior.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
        <div className="text-muted space-y-5 text-[15px] leading-7 lg:col-span-6 lg:col-start-7">
          <p>
            Timber buying goes wrong in the details — the wrong unit, an unclear grade, a size that
            doesn&apos;t match the job, stock that was never actually available. The Githara concept
            is designed around removing that friction.
          </p>
          <p>
            This showcase demonstrates product thinking, visual design and frontend implementation:
            clear specifications, honest availability states, calm composition, and a responsive
            interface built with real code.
          </p>
          <dl className="border-border border-y">
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="border-border/70 grid grid-cols-[110px_1fr] gap-4 border-b py-3 last:border-0"
              >
                <dt className="text-muted font-mono text-[10px] tracking-[0.12em] uppercase">
                  {label}
                </dt>
                <dd className="text-ink/85 text-[13px] leading-6">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="border-border border bg-[#fbf9f4] p-5">
            <p className="text-muted font-mono text-[10px] tracking-[0.14em] uppercase">
              Public showcase notice
            </p>
            <p className="text-muted mt-3 text-sm leading-6">
              This is not a live store. No accounts, checkout, payments, order submission or
              personal-data collection are enabled. Prices and records are illustrative demo data.
            </p>
          </div>
        </div>
      </section>

      <section className="border-border border-y bg-[#fbf9f4]">
        <div className="container-editorial grid gap-10 py-14 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-5">
            <p className="editorial-label text-walnut">Design &amp; engineering</p>
            <h2 className="font-display text-forest mt-4 text-3xl leading-[1.02] tracking-[-0.03em] sm:text-4xl">
              Jeff Kabera Githara
            </h2>
            <p className="text-muted mt-2 font-mono text-[11px] tracking-[0.06em]">
              Web Developer · Software Engineer
            </p>
          </div>
          <div className="space-y-5 lg:col-span-6 lg:col-start-7">
            <p className="text-muted text-[15px] leading-7">
              Designed and engineered as a portfolio piece: a full Next.js application with a typed
              catalogue domain, accessible interactive components, responsive editorial layout, and
              a deliberately honest simulation of a material-commerce experience.
            </p>
            <p className="text-muted text-[15px] leading-7">
              No backend, accounts, payments or business data are used. The focus is craft: material
              storytelling, clear specification, and interface detail.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                href="https://jeffkaberagitharaportfolio.vercel.app/"
                size="md"
                target="_blank"
                rel="noreferrer noopener"
              >
                View the portfolio <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Button>
              <Button
                href="https://github.com/jeffkaberagithara-guru"
                variant="secondary"
                size="md"
                target="_blank"
                rel="noreferrer noopener"
              >
                <Code2 className="h-4 w-4" aria-hidden /> GitHub profile
              </Button>
            </div>
            <p className="text-muted text-xs leading-5">
              Attribution links open external profiles in a new tab. This showcase does not collect
              visitor information.
            </p>
          </div>
        </div>
      </section>

      <section className="container-editorial py-14">
        <div className="border-border flex flex-col justify-between gap-4 border bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-muted font-mono text-[10px] tracking-[0.14em] uppercase">
              Project routes
            </p>
            <p className="text-muted mt-2 max-w-xl text-sm leading-6">
              Browse the catalogue, save materials locally, open the technical journal, or review
              the privacy and terms notes.
            </p>
          </div>
          <div className="text-forest flex flex-wrap gap-4 text-sm font-semibold">
            <Link
              href="/shop"
              className="decoration-copper/40 hover:decoration-copper underline underline-offset-4"
            >
              Catalogue
            </Link>
            <Link
              href="/saved"
              className="decoration-copper/40 hover:decoration-copper underline underline-offset-4"
            >
              Saved
            </Link>
            <Link
              href="/privacy"
              className="decoration-copper/40 hover:decoration-copper underline underline-offset-4"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="decoration-copper/40 hover:decoration-copper underline underline-offset-4"
            >
              Terms
            </Link>
          </div>
        </div>
      </section>
    </StorefrontShell>
  );
}
