import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  title: "Journal",
  description: "Editorial notes on timber, material selection, and craft. Public showcase content.",
};

const notes = [
  {
    id: "001",
    title: "Choosing board material by the job",
    text: "Plywood, MDF, and blockboard each solve different problems. The right choice depends on span, edge treatment, moisture exposure, and finish — not just price.",
  },
  {
    id: "002",
    title: "Reading timber dimensions with confidence",
    text: "Thickness, width, and length should be read together with the selling unit. A clear spec prevents waste, misquotes, and site delays.",
  },
  {
    id: "003",
    title: "Finish is a material decision",
    text: "Oils, sealers, and films change how wood wears and how grain is perceived. Good finishing starts with understanding the substrate and use case.",
  },
];

export default function JournalPage() {
  return (
    <StorefrontShell>
      <PageIntro
        eyebrow="Journal"
        title="Notes on material and making."
        description="Short editorial pieces written for this showcase. They offer general material guidance and do not replace professional structural or site-specific advice."
      />
      <section className="container-editorial py-12 sm:py-16">
        <div className="divide-y divide-border border-y border-border">
          {notes.map((note) => (
            <article key={note.id} className="grid gap-4 py-8 sm:grid-cols-[auto_1fr] sm:gap-8">
              <p className="font-mono text-[11px] tabular-nums tracking-[0.08em] text-copper">NOTE / {note.id}</p>
              <div>
                <h2 className="font-display text-2xl tracking-[-0.02em] text-forest sm:text-3xl">{note.title}</h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted">{note.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </StorefrontShell>
  );
}
