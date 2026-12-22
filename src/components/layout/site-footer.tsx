import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/brand/wordmark";

const groups = [
  {
    title: "Collections",
    links: [
      ["All materials", "/shop"],
      ["Timber", "/categories/timber"],
      ["Hardwood", "/categories/hardwood"],
      ["Boards & panels", "/categories/boards-panels"],
      ["Doors & frames", "/categories/doors-frames"],
      ["Flooring", "/categories/flooring"],
      ["Woodcraft", "/categories/woodcraft"],
    ],
  },
  {
    title: "Studio",
    links: [
      ["Materials", "/materials"],
      ["Journal", "/journal"],
      ["Projects", "/projects"],
      ["Services", "/services"],
      ["Trade", "/trade"],
      ["About", "/about"],
      ["Saved materials", "/saved"],
      ["Design system", "/design-system"],
    ],
  },
  {
    title: "Showcase",
    links: [
      ["Demo bag", "/cart"],
      ["Search", "/search"],
      ["Contact", "/contact"],
      ["Help", "/help"],
      ["Delivery note", "/delivery"],
      ["Returns note", "/returns"],
      ["Privacy note", "/privacy"],
      ["Terms note", "/terms"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-forest text-ivory mt-auto">
      <div className="border-b border-white/10">
        <div className="container-editorial grid gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Githara Timber Co. home" className="inline-flex">
              <Wordmark tone="light" />
            </Link>
            <p className="text-ivory/72 mt-6 max-w-sm text-[15px] leading-7">
              A curated public showcase of timber and wood materials. Built to demonstrate premium
              product design, material storytelling, and frontend craft.
            </p>
            <div className="mt-8 space-y-2 border-t border-white/10 pt-6">
              <p className="text-oak font-mono text-[10px] tracking-[0.16em] uppercase">
                The Material Atelier
              </p>
              <p className="text-ivory/60 text-sm">Materials for things that last.</p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-oak font-mono text-[10px] font-medium tracking-[0.16em] uppercase">
                  {group.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {group.links.map(([label, href]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="group text-ivory/75 inline-flex items-center gap-2 text-sm transition-colors hover:text-white"
                      >
                        <span>{label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container-editorial text-ivory/60 flex flex-col gap-4 py-5 text-[11px] leading-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p>© 2026 Githara Timber Co. Public portfolio showcase — not a live store.</p>
          <p>No accounts, no checkout, no payments, and no personal information collected.</p>
          <p className="text-ivory/70">
            Photography via{" "}
            <a
              href="https://unsplash.com"
              target="_blank"
              rel="noreferrer noopener"
              className="underline decoration-white/15 underline-offset-4 hover:text-white"
            >
              Unsplash
            </a>
            . Workshop video via{" "}
            <a
              href="https://www.pexels.com"
              target="_blank"
              rel="noreferrer noopener"
              className="underline decoration-white/15 underline-offset-4 hover:text-white"
            >
              Pexels
            </a>
            .
          </p>
        </div>
        <p className="sm:text-right">
          Designed &amp; engineered by{" "}
          <a
            href="https://jeffkaberagitharaportfolio.vercel.app/"
            target="_blank"
            rel="noreferrer noopener"
            className="text-ivory/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
          >
            Jeff Kabera Githara
          </a>{" "}
          — Web Developer · Software Engineer.{" "}
          <a
            href="https://github.com/jeffkaberagithara-guru"
            target="_blank"
            rel="noreferrer noopener"
            className="text-ivory/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
          >
            GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
