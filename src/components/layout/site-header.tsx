"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { Wordmark } from "@/components/brand/wordmark";
import { useCart } from "@/components/cart/cart-provider";
import { DemoBagDrawer } from "@/components/cart/demo-bag-drawer";
import { SearchDialog } from "@/components/commerce/search-dialog";

const navItems = [
  { href: "/shop", label: "Shop" },
  { href: "/categories/timber", label: "Timber" },
  { href: "/categories/boards-panels", label: "Boards & Panels" },
  { href: "/categories/doors-frames", label: "Doors & Frames" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
] as const;

function isActivePath(pathname: string, href: string) {
  if (href === "/shop") {
    return (
      pathname === "/shop" ||
      pathname.startsWith("/categories/") ||
      pathname.startsWith("/products/")
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalQuantity, openCart, savedSlugs } = useCart();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="border-border/80 bg-ivory/92 sticky top-0 z-50 border-b backdrop-blur-md">
        <div className="bg-forest text-ivory">
          <p className="container-editorial py-1.5 text-center font-mono text-[9px] tracking-[0.24em] uppercase sm:text-[10px]">
            Quality materials. Thoughtful craft.
          </p>
        </div>

        <div className="container-editorial">
          <div className="flex min-h-16 items-center justify-between gap-2 sm:min-h-[4.25rem] sm:gap-4 lg:min-h-[4.75rem]">
            <Link
              href="/"
              aria-label="Githara Timber Co. home"
              className="text-forest relative z-10 shrink-0 transition-opacity duration-300 hover:opacity-80"
            >
              <Wordmark className="h-[2.1rem] w-auto sm:h-[2.35rem]" />
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-4 xl:flex 2xl:gap-6">
              {navItems.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "relative py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-300",
                      "after:bg-copper after:absolute after:inset-x-0 after:-bottom-[1.15rem] after:h-px after:origin-left after:transition-transform after:duration-300 lg:after:-bottom-[1.35rem]",
                      active
                        ? "text-forest after:scale-x-100"
                        : "text-muted hover:text-forest after:scale-x-0 hover:after:scale-x-100",
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="text-muted hover:text-forest focus-visible:ring-forest/70 inline-flex min-h-11 min-w-10 items-center justify-center gap-2 px-1.5 text-[13px] font-medium transition-colors duration-300 focus-visible:ring-2 focus-visible:outline-none sm:px-2"
                aria-label="Search materials"
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
                <span className="hidden xl:inline">Search</span>
              </button>

              <Link
                href="/saved"
                className="text-muted hover:text-forest focus-visible:ring-forest/70 relative hidden min-h-11 min-w-10 items-center justify-center gap-2 px-1.5 text-[13px] font-medium transition-colors duration-300 focus-visible:ring-2 focus-visible:outline-none sm:inline-flex sm:px-2"
                aria-label={`View saved materials, ${savedSlugs.length} saved`}
              >
                <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
                <span className="hidden xl:inline">Saved</span>
                <span className="text-forest inline-flex min-w-5 items-center justify-center font-mono text-[10px] tracking-[0.04em] tabular-nums">
                  {savedSlugs.length}
                </span>
              </Link>

              <button
                type="button"
                onClick={openCart}
                className="text-muted hover:text-forest focus-visible:ring-forest/70 relative inline-flex min-h-11 min-w-10 items-center justify-center gap-2 px-1.5 text-[13px] font-medium transition-colors duration-300 focus-visible:ring-2 focus-visible:outline-none sm:px-2"
                aria-label={`Open demo bag, ${totalQuantity} items`}
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
                <span className="hidden xl:inline">Demo bag</span>
                <span className="text-forest inline-flex min-w-5 items-center justify-center font-mono text-[10px] tracking-[0.04em] tabular-nums">
                  {totalQuantity}
                </span>
              </button>

              <button
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                className="text-forest hover:bg-forest/5 ml-1 inline-flex h-11 w-11 items-center justify-center transition-colors xl:hidden"
                onClick={() => setMenuOpen((value) => !value)}
              >
                {menuOpen ? (
                  <X className="h-5 w-5" strokeWidth={1.5} />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>

          <div
            id="mobile-nav"
            aria-hidden={!menuOpen}
            inert={!menuOpen}
            className={`border-border/70 overflow-hidden border-t transition-[max-height,opacity] duration-300 xl:hidden ${menuOpen ? "max-h-[40rem] opacity-100" : "max-h-0 border-transparent opacity-0"}`}
          >
            <nav aria-label="Mobile" className="flex flex-col py-5">
              {navItems.map((item, index) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="border-border/60 text-forest flex items-baseline gap-4 border-b py-4 last:border-0"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="text-muted font-mono text-[10px] tabular-nums">
                      0{index + 1}
                    </span>
                    <span
                      className={`text-[15px] font-semibold ${active ? "text-forest" : "text-forest/85"}`}
                    >
                      {item.label}
                    </span>
                  </Link>
                );
              })}
              <div className="mt-2 grid grid-cols-2 gap-2 pt-3">
                <Link
                  href="/saved"
                  onClick={() => setMenuOpen(false)}
                  className="border-border text-forest inline-flex min-h-11 items-center justify-center gap-2 border px-3 text-[13px] font-semibold"
                >
                  <Heart className="h-4 w-4" aria-hidden /> Saved ({savedSlugs.length})
                </Link>
                <button
                  type="button"
                  className="border-border text-forest inline-flex min-h-11 items-center justify-center gap-2 border px-3 text-[13px] font-semibold"
                  onClick={() => {
                    setMenuOpen(false);
                    setSearchOpen(true);
                  }}
                >
                  <Search className="h-4 w-4" aria-hidden /> Search
                </button>
                <button
                  type="button"
                  className="border-border text-forest col-span-2 inline-flex min-h-11 items-center justify-center border text-[13px] font-semibold"
                  onClick={() => {
                    openCart();
                    setMenuOpen(false);
                  }}
                >
                  Demo bag ({totalQuantity})
                </button>
              </div>
            </nav>
          </div>
        </div>
      </header>
      <SearchDialog isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <DemoBagDrawer />
    </>
  );
}
