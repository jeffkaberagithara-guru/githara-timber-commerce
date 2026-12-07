import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";

const groups = [
  {
    title: "Shop",
    links: [
      ["All products", "/shop"],
      ["Construction timber", "/categories/construction-timber"],
      ["Boards & panels", "/categories/boards-panels"],
      ["Projects", "/projects"],
    ],
  },
  {
    title: "Trade & services",
    links: [
      ["Githara Trade", "/trade"],
      ["Request a quote", "/trade/quotes/new"],
      ["Services", "/services"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Information",
    links: [
      ["Delivery & collection", "/delivery"],
      ["Returns", "/returns"],
      ["Help centre", "/help"],
      ["Privacy", "/privacy"],
      ["Terms", "/terms"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-forest text-ivory mt-auto border-t border-[#2b433a]">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-2 xl:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="space-y-5">
          <Wordmark tone="light" />
          <p className="text-ivory/78 max-w-sm text-sm leading-6">
            Premium timber and wood materials for retail, trade and yard operations in Nairobi,
            Kenya. Product specifications, pricing and availability shown in this development build
            are illustrative until verified business data is configured.
          </p>
          <p className="text-oak font-mono text-xs tracking-[0.03em]">
            Materials for things that last.
          </p>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="text-oak text-sm font-bold tracking-[0.08em] uppercase">
              {group.title}
            </h2>
            <ul className="mt-4 space-y-3">
              {group.links.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-ivory/82 text-sm transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell text-ivory/65 flex flex-col gap-3 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Githara Timber Co. Development build — not a production service.</p>
          <p>
            Built by{" "}
            <a
              href="https://jeffkaberagitharaportfolio.vercel.app/"
              className="text-ivory/85 underline decoration-white/20 underline-offset-4 hover:text-white"
            >
              Jeff Kabera Githara
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
