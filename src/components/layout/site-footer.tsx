import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/brand/wordmark";

const groups = [
  {
    title: "Collections",
    links: [
      ["All materials", "/shop"],
      ["Construction timber", "/categories/construction-timber"],
      ["Boards & panels", "/categories/boards-panels"],
      ["Doors & interiors", "/categories/doors-interiors"],
      ["Flooring & exterior", "/categories/flooring-exterior"],
    ],
  },
  {
    title: "Studio",
    links: [
      ["Materials", "/materials"],
      ["Projects", "/projects"],
      ["Journal", "/journal"],
      ["Trade concept", "/trade"],
      ["About", "/about"],
    ],
  },
  {
    title: "Showcase",
    links: [
      ["Demo bag", "/cart"],
      ["Search", "/search"],
      ["Privacy note", "/privacy"],
      ["Terms note", "/terms"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-forest text-ivory">
      <div className="border-b border-white/10">
        <div className="container-editorial grid gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Githara Timber Co. home" className="inline-flex">
              <Wordmark tone="light" />
            </Link>
            <p className="mt-6 max-w-sm text-[15px] leading-7 text-ivory/72">
              A curated public showcase of timber and wood materials. Built to demonstrate
              premium product design, material storytelling, and frontend craft.
            </p>
            <div className="mt-8 space-y-2 border-t border-white/10 pt-6">
              <p className="font-mono text-[10px] tracking-[0.16em] text-oak uppercase">The Material Atelier</p>
              <p className="text-sm text-ivory/60">Materials for things that last.</p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="font-mono text-[10px] font-medium tracking-[0.16em] text-oak uppercase">
                  {group.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {group.links.map(([label, href]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="group inline-flex items-center gap-2 text-sm text-ivory/75 transition-colors hover:text-white"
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

      <div className="container-editorial flex flex-col gap-4 py-5 text-[11px] leading-5 text-ivory/45 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p>© 2026 Githara Timber Co. Public portfolio showcase — not a live store.</p>
          <p>No accounts, no checkout, no payments, and no personal information collected.</p>
        </div>
        <p>
          Concept &amp; engineering by{" "}
          <a
            href="https://jeffkaberagitharaportfolio.vercel.app/"
            className="text-ivory/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
          >
            Jeff Kabera Githara
          </a>
        </p>
      </div>
    </footer>
  );
}
