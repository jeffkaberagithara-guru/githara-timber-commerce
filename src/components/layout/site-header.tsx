"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { Wordmark } from "@/components/brand/wordmark";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/shop", label: "Shop" },
  { href: "/shop#departments", label: "Collections" },
  { href: "/projects", label: "Projects" },
  { href: "/trade", label: "Githara Trade" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
];

export function SiteHeader({ cartCount = 0 }: { cartCount?: number }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-forest text-ivory/90 border-b border-white/10 px-4 py-2.5">
        <div className="container-editorial flex items-center justify-between gap-4 text-[11px] font-medium tracking-[0.08em] uppercase">
          <p className="hidden sm:block">Nairobi yard &amp; showroom — details confirming</p>
          <p className="mx-auto text-center sm:mx-0 sm:text-right">
            <span className="text-oak">Demo catalogue</span>
            <span className="text-ivory/50"> · prices illustrative</span>
          </p>
        </div>
      </div>
      <div
        className={cn(
          "border-b border-border/80 bg-ivory/96 backdrop-blur supports-[backdrop-filter]:bg-ivory/90 transition-[padding] duration-300",
          scrolled ? "py-0" : "py-1",
        )}
      >
        <div className="container-editorial flex min-h-[4.25rem] items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Wordmark className="shrink-0" />
            <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative py-2 text-[13px] font-semibold tracking-[0.01em] text-forest/80 transition-colors hover:text-forest"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-copper transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/search"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-forest/80 transition-colors hover:bg-forest/5 hover:text-forest"
              aria-label="Search products"
            >
              <Search className="h-[18px] w-[18px]" />
            </Link>
            <Link
              href="/account"
              className="hidden h-11 w-11 items-center justify-center rounded-full text-forest/80 transition-colors hover:bg-forest/5 hover:text-forest sm:inline-flex"
              aria-label="Account"
            >
              <User className="h-[18px] w-[18px]" />
            </Link>
            <Link
              href="/cart"
              className="group ml-1 inline-flex h-11 items-center gap-2.5 rounded-full border border-forest/20 bg-transparent px-4 text-[13px] font-semibold text-forest transition-all hover:border-forest hover:bg-forest hover:text-ivory"
              aria-label={`Cart, ${cartCount} items`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex min-w-5 items-center justify-center font-mono text-[11px] tabular-nums text-copper group-hover:text-oak">
                {cartCount}
              </span>
            </Link>
            <button
              type="button"
              className="ml-1 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-forest xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "border-b border-border bg-ivory xl:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav aria-label="Mobile primary" className="container-editorial grid gap-0 py-3">
          {navItems.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-baseline gap-4 border-b border-border/60 py-4 text-forest last:border-0"
              onClick={() => setOpen(false)}
            >
              <span className="font-mono text-[10px] tabular-nums text-muted">0{i + 1}</span>
              <span className="text-[15px] font-semibold">{item.label}</span>
            </Link>
          ))}
          <div className="mt-2 flex gap-3 pt-3 sm:hidden">
            <Link
              href="/account"
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-[var(--radius-md)] border border-border text-sm font-semibold text-forest"
              onClick={() => setOpen(false)}
            >
              Account
            </Link>
            <Link
              href="/search"
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-[var(--radius-md)] border border-border text-sm font-semibold text-forest"
              onClick={() => setOpen(false)}
            >
              Search
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
