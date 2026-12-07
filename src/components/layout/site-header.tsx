"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { Wordmark } from "@/components/brand/wordmark";
import { useCart } from "@/components/cart/cart-provider";
import { DemoBagDrawer } from "@/components/cart/demo-bag-drawer";

const navItems = [
  { href: "/shop", label: "Shop" },
  { href: "/materials", label: "Materials" },
  { href: "/projects", label: "Projects" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
] as const;

function isActivePath(pathname: string, href: string) {
  if (href === "/shop") return pathname === "/shop" || pathname.startsWith("/categories/") || pathname.startsWith("/products/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { totalQuantity, openCart } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-ivory/92 backdrop-blur-md">
      <div className="container-editorial">
        <div className="flex min-h-[4.25rem] items-center justify-between gap-4 lg:min-h-[4.75rem]">
          <Link
            href="/"
            aria-label="Githara Timber Co. home"
            className="relative z-10 shrink-0 text-forest transition-opacity duration-300 hover:opacity-80"
          >
            <Wordmark className="h-[2.1rem] w-auto sm:h-[2.35rem]" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex lg:gap-8">
            {navItems.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "relative py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-300",
                    "after:absolute after:inset-x-0 after:-bottom-[1.15rem] after:h-px after:origin-left after:bg-copper after:transition-transform after:duration-300 lg:after:-bottom-[1.35rem]",
                    active ? "text-forest after:scale-x-100" : "text-muted hover:text-forest after:scale-x-0 hover:after:scale-x-100",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/search"
              className="inline-flex items-center gap-2 px-2 py-2 text-[13px] font-medium text-muted transition-colors duration-300 hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70"
              aria-label="Search materials"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
              <span className="hidden lg:inline">Search</span>
            </Link>

            <button
              type="button"
              onClick={openCart}
              className="relative inline-flex items-center gap-2 px-2 py-2 text-[13px] font-medium text-muted transition-colors duration-300 hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70"
              aria-label={`Open demo bag, ${totalQuantity} items`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
              <span className="hidden lg:inline">Demo bag</span>
              <span className="inline-flex min-w-5 items-center justify-center font-mono text-[10px] tabular-nums tracking-[0.04em] text-forest">
                {totalQuantity}
              </span>
            </button>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="ml-1 inline-flex h-10 w-10 items-center justify-center text-forest transition-colors hover:bg-forest/5 md:hidden"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        <div
          id="mobile-nav"
          className={`overflow-hidden border-t border-border/70 transition-[max-height,opacity] duration-300 md:hidden ${open ? "max-h-[32rem] opacity-100" : "max-h-0 border-transparent opacity-0"}`}
        >
          <nav aria-label="Mobile" className="flex flex-col py-5">
            {navItems.map((item, i) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-baseline gap-4 border-b border-border/60 py-4 text-forest last:border-0"
                  onClick={() => setOpen(false)}
                >
                  <span className="font-mono text-[10px] tabular-nums text-muted">0{i + 1}</span>
                  <span className={`text-[15px] font-semibold ${active ? "text-forest" : "text-forest/85"}`}>{item.label}</span>
                </Link>
              );
            })}
            <div className="mt-2 flex gap-3 pt-3">
              <Link
                href="/search"
                className="inline-flex min-h-11 flex-1 items-center justify-center border border-border text-sm font-semibold text-forest"
                onClick={() => setOpen(false)}
              >
                Search
              </Link>
              <button
                type="button"
                className="inline-flex min-h-11 flex-1 items-center justify-center border border-border text-sm font-semibold text-forest"
                onClick={() => { openCart(); setOpen(false); }}
              >
                Demo bag ({totalQuantity})
              </button>
            </div>
          </nav>
        </div>
      </div>
      <DemoBagDrawer />
    </header>
  );
}
