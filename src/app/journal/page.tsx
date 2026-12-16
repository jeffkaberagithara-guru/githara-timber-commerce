import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { journalArticles } from "@/domain/journal";

export const metadata: Metadata = {
  alternates: { canonical: "/journal" },
  title: "The material journal",
  description:
    "Editorial notes on timber, board selection, finishing and architecture. Public showcase content for the Githara Timber Co. concept.",
};

export default function JournalPage() {
  const [lead, ...rest] = journalArticles;

  return (
    <StorefrontShell>
      <section className="border-border bg-ivory border-b">
        <div className="container-editorial py-12 sm:py-16 lg:py-20">
          <p className="editorial-label text-walnut flex items-center gap-3">
            <span className="bg-copper inline-block h-px w-8" />
            The material journal
          </p>
          <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h1 className="font-display text-forest max-w-3xl text-4xl leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:col-span-7 lg:text-6xl">
              Notes on material and making.
            </h1>
            <p className="text-muted max-w-md text-[15px] leading-7 lg:col-span-5 lg:ml-auto">
              General guidance written for this showcase. These notes are educational only and do
              not replace professional structural, site-specific or supplier advice.
            </p>
          </div>
        </div>
      </section>

      <section className="container-editorial py-12 sm:py-16">
        <Link
          href={`/journal/${lead.slug}`}
          className="group border-border grid gap-6 border bg-white lg:grid-cols-2"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-[#e8e2d7] lg:aspect-auto lg:min-h-[24rem]">
            <Image
              src={lead.image}
              alt={lead.imageAlt}
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <div className="text-muted flex items-center gap-3 font-mono text-[10px] tracking-[0.12em] uppercase">
              <span className="text-walnut">{lead.guideNumber}</span>
              <span className="bg-border h-px w-6" />
              <span>{lead.category}</span>
            </div>
            <h2 className="font-display text-forest mt-5 text-3xl leading-[1.02] tracking-[-0.02em] sm:text-4xl">
              {lead.title}
            </h2>
            <p className="text-muted mt-4 text-[15px] leading-7">{lead.excerpt}</p>
            <span className="text-forest mt-6 inline-flex items-center gap-2 text-sm font-semibold">
              Read the guide{" "}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </span>
            <span className="text-muted mt-4 font-mono text-[10px] tracking-[0.1em] uppercase">
              {lead.readTime}
            </span>
          </div>
        </Link>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {rest.map((article) => (
            <Link
              key={article.slug}
              href={`/journal/${article.slug}`}
              className="group border-border bg-ivory hover:border-forest/30 flex flex-col border transition-colors"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#e8e2d7]">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="text-muted flex items-center justify-between font-mono text-[9px] tracking-[0.12em] uppercase">
                  <span className="text-walnut">{article.guideNumber}</span>
                  <span>{article.readTime}</span>
                </div>
                <p className="text-muted mt-3 font-mono text-[9px] tracking-[0.12em] uppercase">
                  {article.category}
                </p>
                <h2 className="font-display text-forest mt-2 text-xl leading-snug tracking-[-0.01em]">
                  {article.title}
                </h2>
                <p className="text-muted mt-2 line-clamp-3 flex-1 text-[13px] leading-6">
                  {article.excerpt}
                </p>
                <span className="text-forest mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold">
                  Read guide <ArrowUpRight className="h-3 w-3" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <p className="border-border text-muted mt-12 max-w-2xl border-t pt-6 text-xs leading-5">
          Journal content is written for a public portfolio showcase. It offers general orientation
          and should not be treated as certified engineering, safety or product guidance.
        </p>
      </section>
    </StorefrontShell>
  );
}
