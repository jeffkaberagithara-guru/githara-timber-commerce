"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { Wordmark } from "@/components/brand/wordmark";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/shop", label: "Shop" },
  { href: "/categories/construction-timber", label: "Departments" },
  { href: "/projects", label: "Projects" },
  { href: "/trade", label: "Trade" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-border/80 bg-ivory/95 supports-[backdrop-filter]:bg-ivory/88 sticky top-0 z-50 border-b backdrop-blur">
      <div className="bg-forest text-ivory px-4 py-2 text-center text-xs font-medium tracking-[0.02em] sm:text-sm">
        Nairobi yard &amp; showroom details are being confirmed. Prices shown in demo catalogue are
        illustrative.
      </div>
      <div className="container-shell flex min-h-20 items-center justify-between gap-4 py-3">
        <Wordmark />
        <nav aria-label="Primary" className="hidden items-center gap-6 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-forest/88 hover:text-forest text-sm font-semibold transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/search"
            className="border-border text-forest hover:bg-subtle-surface inline-flex h-11 w-11 items-center justify-center rounded-full border bg-white transition-colors"
            aria-label="Search products"
          >
            <Search className="h-5 w-5" />
          </Link>
          <Link
            href="/account"
            className="border-border text-forest hover:bg-subtle-surface hidden h-11 w-11 items-center justify-center rounded-full border bg-white transition-colors sm:inline-flex"
            aria-label="Account"
          >
            <User className="h-5 w-5" />
          </Link>
          <Link
            href="/cart"
            className="border-forest bg-forest text-ivory inline-flex h-11 items-center justify-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors hover:bg-[#223b33]"
            aria-label="Cart"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
          </Link>
          <button
            type="button"
            className="border-border text-forest inline-flex h-11 w-11 items-center justify-center rounded-full border bg-white xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <div
        id="mobile-nav"
        className={cn("border-border bg-ivory border-t xl:hidden", open ? "block" : "hidden")}
      >
        <nav aria-label="Mobile primary" className="container-shell grid gap-1 py-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-forest hover:bg-subtle-surface rounded-md px-3 py-3 text-base font-semibold"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/account"
            className="text-forest hover:bg-subtle-surface rounded-md px-3 py-3 text-base font-semibold sm:hidden"
            onClick={() => setOpen(false)}
          >
            Account
          </Link>
        </nav>
      </div>
    </header>
  );
}
