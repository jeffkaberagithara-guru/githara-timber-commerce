import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { Button } from "@/components/ui/button";
import { getArticleBySlug, journalArticles } from "@/domain/journal";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return journalArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Guide not found" };
  }
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/journal/${article.slug}` },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const others = journalArticles.filter((entry) => entry.slug !== article.slug).slice(0, 2);

  return (
    <StorefrontShell>
      <article>
        <header className="border-border bg-ivory border-b">
          <div className="container-editorial py-10 sm:py-14 lg:py-16">
            <Link
              href="/journal"
              className="text-muted hover:text-forest inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> All guides
            </Link>
            <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <div className="text-muted flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.12em] uppercase">
                  <span className="text-walnut">{article.guideNumber}</span>
                  <span className="bg-border h-px w-6" />
                  <span>{article.category}</span>
                  <span className="bg-border h-px w-6" />
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3 w-3" aria-hidden /> {article.readTime}
                  </span>
                </div>
                <h1 className="font-display text-forest mt-5 max-w-4xl text-4xl leading-[0.96] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                  {article.title}
                </h1>
              </div>
              <p className="text-muted max-w-md text-[15px] leading-7 lg:col-span-4 lg:ml-auto">
                {article.excerpt}
              </p>
            </div>
          </div>
        </header>

        <div className="container-editorial py-10 sm:py-14">
          <div className="relative aspect-[16/9] overflow-hidden bg-[#e8e2d7]">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <p className="bg-ivory/90 text-forest absolute bottom-4 left-4 px-3 py-1.5 font-mono text-[9px] tracking-[0.12em] uppercase">
              Illustrative material study
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:col-span-3">
              <div className="border-forest/20 sticky top-28 border-t pt-4">
                <p className="text-muted font-mono text-[10px] tracking-[0.14em] uppercase">
                  In this guide
                </p>
                <ol className="mt-4 space-y-2.5">
                  {article.sections.map((section, index) => (
                    <li
                      key={section.heading}
                      className="text-muted flex gap-2.5 text-[12px] leading-5"
                    >
                      <span className="text-walnut font-mono text-[10px] tabular-nums">
                        0{index + 1}
                      </span>
                      <span>{section.heading}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>

            <div className="lg:col-span-9">
              {article.sections.map((section, index) => (
                <section key={section.heading} className={index === 0 ? "" : "mt-10"}>
                  <h2 className="font-display text-forest text-2xl leading-tight tracking-[-0.02em] sm:text-3xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)} className="text-ink/85 text-[15px] leading-8">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {section.list ? (
                    <ul className="border-border mt-5 border bg-[#fbf9f4] p-5">
                      {section.list.map((item) => (
                        <li
                          key={item}
                          className="text-ink/80 flex gap-3 py-1.5 text-[14px] leading-6"
                        >
                          <span className="bg-copper mt-2.5 h-1.5 w-1.5 flex-none rounded-full" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {index === 1 ? (
                    <blockquote className="border-copper mt-8 border-l-2 pl-5">
                      <p className="font-display text-forest text-2xl leading-snug tracking-[-0.01em] sm:text-3xl">
                        “{article.pullQuote}”
                      </p>
                    </blockquote>
                  ) : null}
                </section>
              ))}

              <div className="border-border mt-12 border bg-[#fbf9f4] p-6">
                <p className="text-muted font-mono text-[10px] tracking-[0.14em] uppercase">
                  Showcase note
                </p>
                <p className="text-muted mt-2 text-sm leading-6">
                  Written as general educational content for this public portfolio. It is not
                  certified engineering, safety or product guidance. Confirm all material decisions
                  with qualified professionals and the supplier.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="border-border border-t bg-white py-14">
        <div className="container-editorial">
          <div className="border-border flex items-end justify-between gap-4 border-b pb-4">
            <h2 className="font-display text-forest text-3xl leading-tight tracking-[-0.02em]">
              Continue reading
            </h2>
            <Button href="/journal" variant="tertiary" size="md" className="px-0">
              All guides <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/journal/${other.slug}`}
                className="group border-border bg-ivory hover:border-forest/30 grid grid-cols-[96px_1fr] gap-4 border p-3 transition-colors"
              >
                <div className="relative aspect-square overflow-hidden bg-[#e8e2d7]">
                  <Image src={other.image} alt="" fill className="object-cover" sizes="96px" />
                </div>
                <div className="min-w-0 py-1">
                  <p className="text-walnut font-mono text-[9px] tracking-[0.12em] uppercase">
                    {other.guideNumber} · {other.category}
                  </p>
                  <h3 className="font-display text-forest mt-1.5 text-lg leading-snug tracking-[-0.01em]">
                    {other.title}
                  </h3>
                  <span className="text-forest mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold">
                    Read <ArrowRight className="h-3 w-3" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </StorefrontShell>
  );
}
