# Githara Timber Co. — Complete TypeScript & Next.js Codebase

A self-contained reference for the flat (root `app/`) variant of the Githara
Timber Co. storefront. Copy these files into a fresh Next.js (App Router)
project. This document is a reference only; the live repository uses the
`src/` structure with Tailwind v4 tokens (see `src/app/globals.css`).

Stack: Next.js App Router, TypeScript, Tailwind CSS, `lucide-react`.

> All data is illustrative demonstration data. No real orders, payments, or
> personal data are processed.

---

## 1. `tailwind.config.ts`

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "forest-ink": "#192B25",
        "warm-ivory": "#F3EFE6",
        "ivory-light": "#FDF9F0",
        walnut: "#76533E",
        "natural-oak": "#B9875D",
        "burnished-copper": "#A66C50",
        "soft-sage": "#A6AA95",
        "ink-primary": "#202521",
        "ink-secondary": "#6D746D",
        "subtle-border": "#DED8CC",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
```

---

## 2. `types/githara.ts`

```ts
export type MaterialCategory =
  | "Timber"
  | "Hardwood"
  | "Boards & Panels"
  | "Doors & Frames"
  | "Flooring"
  | "Woodcraft & Accessories";

export interface MaterialDimension {
  label: string;
  thicknessMm: number;
  widthMm: number;
  lengthMm: number;
}

export interface MaterialFinish {
  name: string;
  swatchHex: string;
}

export interface MaterialProduct {
  sku: string;
  name: string;
  category: MaterialCategory;
  species: string;
  grade: string;
  priceKes: number;
  unit: string;
  moistureContent: string;
  densityKgM3: number;
  jankaHardnessN?: number;
  dimensions: MaterialDimension[];
  finishes: MaterialFinish[];
  description: string;
  applications: string[];
  imageUrl: string;
  isDemoStock: boolean;
}

export interface DemoBagItem {
  sku: string;
  name: string;
  dimensionLabel: string;
  finishName: string;
  priceKes: number;
  quantity: number;
  imageUrl: string;
}

export interface JournalArticle {
  slug: string;
  guideNumber: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  imageUrl: string;
}
```

---

## 3. `data/materials.ts`

```ts
import { MaterialProduct, JournalArticle } from "@/types/githara";

export const DEMO_MATERIALS: MaterialProduct[] = [
  {
    sku: "GTH-HWD-001",
    name: "Premium Oak Timber",
    category: "Hardwood",
    species: "Quercus alba (White Oak)",
    grade: "FAS / Select",
    priceKes: 6400,
    unit: "linear m",
    moistureContent: "8% – 10% (Kiln-Dried)",
    densityKgM3: 755,
    jankaHardnessN: 6000,
    dimensions: [
      { label: "25×150×2400mm", thicknessMm: 25, widthMm: 150, lengthMm: 2400 },
      { label: "50×200×3000mm", thicknessMm: 50, widthMm: 200, lengthMm: 3000 },
      { label: "50×250×3600mm", thicknessMm: 50, widthMm: 250, lengthMm: 3600 },
    ],
    finishes: [
      { name: "Raw Kiln-Dried", swatchHex: "#E6DFD3" },
      { name: "Planed All Round", swatchHex: "#DFC3A5" },
      { name: "Natural Matte Oil", swatchHex: "#B9875D" },
    ],
    description:
      "Natural oak timber with a distinctive grain character, suitable for carefully crafted furniture and interior applications.",
    applications: [
      "Custom Architectural Cabinetry & Millwork",
      "Solid Hardwood Dining & Boardroom Tables",
      "Interior Wall Cladding & Acoustic Battens",
      "Structural Stair Treads & Handrails",
    ],
    imageUrl: "/images/oak-timber.jpg",
    isDemoStock: true,
  },
  {
    sku: "GTH-PLY-018",
    name: "Baltic Birch Architectural Ply",
    category: "Boards & Panels",
    species: "Betula pendula",
    grade: "B/BB",
    priceKes: 11200,
    unit: "sheet",
    moistureContent: "7% – 9%",
    densityKgM3: 680,
    dimensions: [{ label: "18×1220×2440mm", thicknessMm: 18, widthMm: 1220, lengthMm: 2440 }],
    finishes: [{ name: "Raw Sanded", swatchHex: "#EDE5D5" }],
    description:
      "Multi-ply architectural birch core engineered for dimensional stability and clean exposed-edge joinery.",
    applications: ["Cabinet Carcasses", "Exposed-Edge Shelving", "Acoustic Panels"],
    imageUrl: "/images/birch-ply.jpg",
    isDemoStock: true,
  },
  {
    sku: "GTH-MVU-014",
    name: "Kiln-Dried Mvule Plank",
    category: "Timber",
    species: "Milicia excelsa",
    grade: "Select",
    priceKes: 4850,
    unit: "length",
    moistureContent: "10% – 12%",
    densityKgM3: 660,
    dimensions: [{ label: "50×150×2400mm", thicknessMm: 50, widthMm: 150, lengthMm: 2400 }],
    finishes: [{ name: "Planed All Round", swatchHex: "#B9875D" }],
    description:
      "Classic East African hardwood prized for golden-brown interlocking grain and natural durability.",
    applications: ["Exterior Doors", "Window Frames", "Architectural Joinery"],
    imageUrl: "/images/mvule-plank.jpg",
    isDemoStock: true,
  },
  {
    sku: "GTH-DOR-044",
    name: "Walnut Flush Architectural Door",
    category: "Doors & Frames",
    species: "Juglans nigra",
    grade: "Architectural",
    priceKes: 42000,
    unit: "unit",
    moistureContent: "8% – 10%",
    densityKgM3: 640,
    dimensions: [{ label: "44×900×2100mm", thicknessMm: 44, widthMm: 900, lengthMm: 2100 }],
    finishes: [{ name: "Matte Hardwax Oil", swatchHex: "#76533E" }],
    description:
      "Solid-core architectural flush door veneered in book-matched American black walnut.",
    applications: ["Residential Suites", "Executive Offices", "Boutique Hospitality"],
    imageUrl: "/images/walnut-door.jpg",
    isDemoStock: true,
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "understanding-timber-dimensions",
    guideNumber: "GUIDE 01",
    category: "Technical Guide",
    readTime: "6 min read",
    title: "Understanding timber dimensions: nominal versus finished sizes.",
    excerpt:
      "Nominal versus finished sizes, kerf allowances, and how to specify rough-sawn versus planed-all-round sections for joinery.",
    imageUrl: "/images/journal-dimensions.jpg",
  },
  {
    slug: "choosing-the-right-board-for-cabinetry",
    guideNumber: "GUIDE 02",
    category: "Materials",
    readTime: "5 min read",
    title: "Choosing the right board for cabinetry.",
    excerpt:
      "Comparing marine-grade plywood, birch core, and veneered MDF for dimensional stability and clean edge detailing.",
    imageUrl: "/images/journal-cabinetry.jpg",
  },
  {
    slug: "natural-wood-finishes-explained",
    guideNumber: "GUIDE 03",
    category: "Craftsmanship",
    readTime: "7 min read",
    title: "Natural wood finishes explained.",
    excerpt:
      "A comparative study of penetrating tung oils, hardwax finishes, and waterborne matte lacquers under East African UV.",
    imageUrl: "/images/journal-finishes.jpg",
  },
  {
    slug: "timber-in-contemporary-architecture",
    guideNumber: "GUIDE 04",
    category: "Architecture",
    readTime: "10 min read",
    title: "Timber in contemporary architecture.",
    excerpt:
      "How East African architects are specifying structural hardwoods and engineered timber assemblies for thermal mass.",
    imageUrl: "/images/journal-architecture.jpg",
  },
];
```

---

## 4. `app/layout.tsx`

```tsx
import type { Metadata } from "next";
import { Fraunces, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Githara Timber Co. — Materials for things that last.",
  description:
    "Nairobi-based architectural material atelier dedicated to kiln-dried hardwoods, precision-milled panels, and enduring East African interiors.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} ${ibmPlexMono.variable}`}>
      <body className="bg-warm-ivory text-ink-primary font-sans antialiased">{children}</body>
    </html>
  );
}
```

---

## 5. `components/Navbar.tsx`

```tsx
"use client";

import Link from "next/link";
import { Search, Heart, ShoppingBag } from "lucide-react";

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
  onOpenSearch: () => void;
}

export function Navbar({ bagCount, onOpenBag, onOpenSearch }: NavbarProps) {
  return (
    <header className="bg-warm-ivory/95 border-subtle-border sticky top-0 z-40 w-full border-b backdrop-blur">
      <div className="bg-forest-ink text-warm-ivory py-1.5 text-center font-mono text-[11px] tracking-[0.2em] uppercase">
        QUALITY MATERIALS. THOUGHTFUL CRAFT.
      </div>

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="bg-forest-ink flex h-8 w-8 items-center justify-center rounded">
            <span className="text-warm-ivory font-sans text-sm font-bold">G</span>
          </div>
          <div className="leading-tight">
            <span className="text-forest-ink block font-sans text-sm font-bold tracking-[0.2em]">
              GITHARA
            </span>
            <span className="text-ink-secondary block font-mono text-[9px] tracking-[0.22em]">
              TIMBER CO. • NAIROBI
            </span>
          </div>
        </Link>

        <nav className="text-ink-secondary hidden items-center gap-8 font-sans text-sm md:flex">
          <Link href="/shop" className="hover:text-forest-ink transition-colors">
            Shop
          </Link>
          <Link href="/shop?category=Timber" className="hover:text-forest-ink transition-colors">
            Timber
          </Link>
          <Link
            href="/shop?category=Boards+%26+Panels"
            className="hover:text-forest-ink transition-colors"
          >
            Boards & Panels
          </Link>
          <Link
            href="/shop?category=Doors+%26+Frames"
            className="hover:text-forest-ink transition-colors"
          >
            Doors & Interiors
          </Link>
          <Link href="/journal" className="hover:text-forest-ink transition-colors">
            Material Journal
          </Link>
          <Link href="/about" className="hover:text-forest-ink transition-colors">
            About
          </Link>
        </nav>

        <div className="text-forest-ink flex items-center gap-4">
          <button
            onClick={onOpenSearch}
            aria-label="Search materials"
            className="hover:bg-subtle-border/40 rounded p-2 transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>
          <Link
            href="/shop?saved=true"
            aria-label="Saved materials"
            className="hover:bg-subtle-border/40 rounded p-2 transition-colors"
          >
            <Heart className="h-4 w-4" />
          </Link>
          <button
            onClick={onOpenBag}
            aria-label="Open demo shopping bag"
            className="hover:bg-subtle-border/40 relative rounded p-2 transition-colors"
          >
            <ShoppingBag className="h-4 w-4" />
            {bagCount > 0 && (
              <span className="bg-forest-ink text-warm-ivory absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full font-mono text-[10px]">
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
```

---

## 6. `components/Footer.tsx`

```tsx
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-ivory-light border-subtle-border text-ink-primary border-t">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-16 md:grid-cols-4 md:px-8">
        <div className="space-y-3">
          <span className="text-forest-ink block font-sans text-base font-bold tracking-[0.2em]">
            GITHARA
          </span>
          <p className="text-ink-secondary text-xs leading-relaxed">
            Architectural timber, kiln-dried hardwoods, and precision-milled panels for enduring
            East African spaces.
          </p>
          <p className="text-ink-secondary font-mono text-[10px] tracking-widest uppercase">
            NAIROBI, KENYA
          </p>
        </div>

        <div className="space-y-2 text-xs">
          <h4 className="text-ink-secondary mb-3 font-mono tracking-widest uppercase">Catalogue</h4>
          <Link href="/shop" className="hover:text-forest-ink block">
            Shop All
          </Link>
          <Link href="/shop?category=Timber" className="hover:text-forest-ink block">
            Timber
          </Link>
          <Link href="/shop?category=Boards+%26+Panels" className="hover:text-forest-ink block">
            Boards & Panels
          </Link>
          <Link href="/shop?category=Doors+%26+Frames" className="hover:text-forest-ink block">
            Doors & Interiors
          </Link>
        </div>

        <div className="space-y-2 text-xs">
          <h4 className="text-ink-secondary mb-3 font-mono tracking-widest uppercase">Atelier</h4>
          <Link href="/about" className="hover:text-forest-ink block">
            About Githara
          </Link>
          <Link href="/journal" className="hover:text-forest-ink block">
            Material Journal
          </Link>
        </div>

        <div className="space-y-2 text-xs">
          <h4 className="text-ink-secondary mb-3 font-mono tracking-widest uppercase">Notice</h4>
          <p className="text-ink-secondary leading-relaxed">
            Public interactive product-discovery showcase. All prices in KES and stock indicators
            are illustrative.
          </p>
        </div>
      </div>

      <div className="border-subtle-border text-ink-secondary mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 border-t px-4 py-5 font-mono text-[11px] md:flex-row md:px-8">
        <span>© 2025 Githara Timber Co. — Materials for things that last.</span>
        <span>PUBLIC INTERACTIVE SHOWCASE</span>
      </div>
    </footer>
  );
}
```

---

## 7. `components/DemoBagDrawer.tsx`

```tsx
"use client";

import { DemoBagItem } from "@/types/githara";
import { X, Minus, Plus, Info } from "lucide-react";

interface DemoBagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: DemoBagItem[];
  onUpdateQty: (sku: string, delta: number) => void;
  onRemove: (sku: string) => void;
}

export function DemoBagDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
}: DemoBagDrawerProps) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.priceKes * item.quantity, 0);

  return (
    <div className="bg-forest-ink/40 fixed inset-0 z-50 flex justify-end backdrop-blur-sm">
      <div className="bg-ivory-light border-subtle-border flex h-full w-full max-w-md flex-col border-l shadow-2xl">
        <div className="border-subtle-border flex items-center justify-between border-b p-5">
          <h2 className="text-forest-ink font-mono text-xs font-semibold tracking-widest uppercase">
            Demo Shopping Bag ({items.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          <button onClick={onClose} aria-label="Close bag" className="p-1">
            <X className="text-ink-primary h-5 w-5" />
          </button>
        </div>

        <div className="bg-warm-ivory border-subtle-border text-ink-secondary flex items-start gap-2.5 border-b px-5 py-3 text-xs">
          <Info className="text-forest-ink mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Public interactive showcase — local demonstration bag only. No real checkout or payment
            processing.
          </span>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {items.length === 0 ? (
            <p className="text-ink-secondary py-12 text-center text-sm">
              Your demonstration bag is currently empty.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.sku}
                className="border-subtle-border flex gap-4 rounded border bg-white p-3"
              >
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="border-subtle-border h-16 w-16 rounded border object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between">
                    <h3 className="text-forest-ink truncate font-serif text-sm">{item.name}</h3>
                    <button
                      onClick={() => onRemove(item.sku)}
                      className="text-ink-secondary hover:text-ink-primary"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="text-ink-secondary mt-0.5 font-mono text-[11px]">
                    {item.dimensionLabel} • {item.finishName}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="border-subtle-border flex items-center rounded border">
                      <button
                        onClick={() => onUpdateQty(item.sku, -1)}
                        className="hover:bg-warm-ivory p-1"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-2.5 font-mono text-xs">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.sku, 1)}
                        className="hover:bg-warm-ivory p-1"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="text-forest-ink font-mono text-xs font-semibold">
                      KES {(item.priceKes * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-subtle-border space-y-4 border-t bg-white p-5">
          <div className="flex items-baseline justify-between">
            <span className="text-ink-secondary font-mono text-xs tracking-wider uppercase">
              Subtotal
            </span>
            <span className="text-forest-ink font-serif text-xl">
              KES {subtotal.toLocaleString()}{" "}
              <span className="text-ink-secondary font-mono text-[11px]">Illustrative</span>
            </span>
          </div>
          <button
            onClick={onClose}
            className="bg-forest-ink text-warm-ivory hover:bg-forest-ink/90 w-full rounded py-3 font-mono text-xs tracking-widest uppercase transition-colors"
          >
            View Demo Bag
          </button>
        </div>
      </div>
    </div>
  );
}
```

---

## 8. `app/page.tsx` (Homepage)

```tsx
import Link from "next/link";
import { DEMO_MATERIALS, JOURNAL_ARTICLES } from "@/data/materials";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <main className="bg-warm-ivory text-ink-primary">
      {/* Asymmetric Editorial Hero */}
      <section className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-12 md:px-8 md:py-20 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <span className="text-ink-secondary block font-mono text-[11px] tracking-[0.2em] uppercase">
            GITHARA / MATERIAL COLLECTION 001 / NAIROBI
          </span>
          <h1 className="text-forest-ink font-serif text-4xl leading-[1.08] tracking-tight md:text-6xl">
            THE BEAUTY OF WOOD. THE ART OF BUILDING.
          </h1>
          <p className="text-ink-secondary text-base leading-relaxed">
            Discover thoughtfully selected timber, exceptional wood materials and everything you
            need to bring your next project to life.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/shop"
              className="bg-forest-ink text-warm-ivory hover:bg-forest-ink/90 rounded px-6 py-3.5 font-mono text-xs tracking-widest uppercase transition-colors"
            >
              Explore the Collection
            </Link>
            <Link
              href="/about"
              className="border-subtle-border bg-ivory-light text-forest-ink hover:border-forest-ink rounded border px-6 py-3.5 font-mono text-xs tracking-widest uppercase transition-colors"
            >
              Discover Materials
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="bg-ivory-light border-subtle-border aspect-[16/10] overflow-hidden border">
            <img
              src="/images/hero-interior.jpg"
              alt="Architectural timber interior"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Curated Specimens */}
      <section className="border-subtle-border mx-auto max-w-[1440px] border-t px-4 py-16 md:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-ink-secondary font-mono text-[11px] tracking-widest uppercase">
              Curated Specimens
            </span>
            <h2 className="text-forest-ink mt-1 font-serif text-3xl">
              Considered materials. Exceptional possibilities.
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-forest-ink flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase hover:underline"
          >
            <span>View Full Catalogue</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DEMO_MATERIALS.map((item) => (
            <Link
              key={item.sku}
              href={`/products/${item.sku}`}
              className="group bg-ivory-light border-subtle-border hover:border-forest-ink overflow-hidden rounded border transition-colors"
            >
              <div className="bg-warm-ivory relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="bg-warm-ivory/95 border-subtle-border absolute top-3 left-3 border px-2 py-0.5 font-mono text-[10px] tracking-wider">
                  DEMO STOCK
                </span>
              </div>
              <div className="space-y-1.5 p-4">
                <span className="text-ink-secondary font-mono text-[10px] tracking-wider uppercase">
                  {item.category}
                </span>
                <h3 className="text-forest-ink font-serif text-lg">{item.name}</h3>
                <p className="text-ink-secondary font-mono text-xs">{item.dimensions[0].label}</p>
                <div className="border-subtle-border flex items-baseline justify-between border-t pt-2">
                  <span className="text-forest-ink font-mono text-xs font-semibold">
                    KES {item.priceKes.toLocaleString()}
                  </span>
                  <span className="text-ink-secondary font-mono text-[10px]">/ {item.unit}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Material Journal Preview */}
      <section className="border-subtle-border mx-auto max-w-[1440px] border-t px-4 py-16 md:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <span className="text-ink-secondary font-mono text-[11px] tracking-widest uppercase">
              Technical Monographs
            </span>
            <h2 className="text-forest-ink mt-1 font-serif text-3xl">THE MATERIAL JOURNAL</h2>
          </div>
          <Link
            href="/journal"
            className="text-forest-ink font-mono text-xs tracking-wider uppercase hover:underline"
          >
            All Articles →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNAL_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/journal#${article.slug}`}
              className="bg-ivory-light border-subtle-border hover:border-forest-ink space-y-3 rounded border p-4 transition-colors"
            >
              <span className="text-ink-secondary font-mono text-[10px] tracking-widest uppercase">
                {article.guideNumber}
              </span>
              <h3 className="text-forest-ink font-serif text-lg leading-snug">{article.title}</h3>
              <p className="text-ink-secondary line-clamp-3 text-xs">{article.excerpt}</p>
              <span className="text-forest-ink inline-block pt-1 font-mono text-[11px]">
                Read monograph →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Brand Statement */}
      <section className="bg-forest-ink text-warm-ivory px-4 py-24 text-center">
        <div className="mx-auto max-w-3xl space-y-4">
          <span className="text-soft-sage font-mono text-[11px] tracking-[0.25em] uppercase">
            The Githara Standard
          </span>
          <h2 className="font-serif text-4xl tracking-tight md:text-5xl">
            BUILT AROUND MATERIALS. MADE TO LAST.
          </h2>
          <p className="text-warm-ivory/80 text-sm md:text-base">
            Githara celebrates the beauty, character and possibilities of wood.
          </p>
        </div>
      </section>
    </main>
  );
}
```

---

## 9. `app/shop/page.tsx` (Shop Catalogue)

```tsx
"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { DEMO_MATERIALS } from "@/data/materials";
import { MaterialCategory } from "@/types/githara";

const CATEGORIES: MaterialCategory[] = ["Timber", "Hardwood", "Boards & Panels", "Doors & Frames"];

export default function ShopPage() {
  const [selectedCategories, setSelectedCategories] = useState<MaterialCategory[]>([]);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const toggleCategory = (cat: MaterialCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  };

  const filteredMaterials = useMemo(() => {
    let list = DEMO_MATERIALS.filter((item) =>
      selectedCategories.length === 0 ? true : selectedCategories.includes(item.category),
    );
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.priceKes - b.priceKes);
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.priceKes - a.priceKes);
    return list;
  }, [selectedCategories, sortBy]);

  return (
    <main className="bg-warm-ivory min-h-screen py-12">
      <div className="mx-auto max-w-[1440px] space-y-8 px-4 md:px-8">
        <div>
          <span className="text-ink-secondary font-mono text-xs">Home / Shop / All Materials</span>
          <h1 className="text-forest-ink mt-2 font-serif text-4xl">
            Architectural Timber & Material Catalogue
          </h1>
          <p className="text-ink-secondary mt-2 max-w-2xl text-sm">
            Curated solid hardwoods, engineered panels, and bespoke architectural joinery—graded and
            kiln-dried for enduring East African architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="bg-ivory-light border-subtle-border h-fit space-y-6 rounded border p-5 lg:col-span-3">
            <h2 className="text-forest-ink font-mono text-xs font-semibold tracking-widest uppercase">
              Filter Specifications
            </h2>
            <div className="space-y-2">
              <span className="text-ink-secondary block font-mono text-[11px] uppercase">
                Material Category
              </span>
              {CATEGORIES.map((cat) => (
                <label key={cat} className="flex cursor-pointer items-center gap-2.5 text-sm">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                    className="accent-forest-ink"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </aside>

          <div className="space-y-6 lg:col-span-9">
            <div className="text-ink-secondary flex items-center justify-between font-mono text-xs">
              <span>Showing {filteredMaterials.length} demonstration materials</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-ivory-light border-subtle-border text-ink-primary rounded border px-3 py-1.5"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMaterials.map((item) => (
                <Link
                  key={item.sku}
                  href={`/products/${item.sku}`}
                  className="bg-ivory-light border-subtle-border hover:border-forest-ink overflow-hidden rounded border transition-colors"
                >
                  <div className="bg-warm-ivory relative aspect-[4/3]">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                    <span className="bg-warm-ivory/95 border-subtle-border absolute top-3 left-3 border px-2 py-0.5 font-mono text-[10px]">
                      DEMO STOCK
                    </span>
                  </div>
                  <div className="space-y-1.5 p-4">
                    <div className="text-ink-secondary flex justify-between font-mono text-[10px]">
                      <span>{item.category.toUpperCase()}</span>
                      <span>{item.sku}</span>
                    </div>
                    <h3 className="text-forest-ink font-serif text-lg">{item.name}</h3>
                    <p className="text-ink-secondary font-mono text-xs">
                      {item.dimensions[0].label}
                    </p>
                    <p className="text-forest-ink border-subtle-border border-t pt-2 font-mono text-xs font-semibold">
                      KES {item.priceKes.toLocaleString()} / {item.unit} • Illustrative
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
```

---

## 10. `app/products/[sku]/page.tsx` (Product Detail + Volume Calculator)

```tsx
"use client";

import { useState, useMemo } from "react";
import { DEMO_MATERIALS } from "@/data/materials";
import { ShoppingBag } from "lucide-react";

export default function ProductDetailPage({ params }: { params: { sku: string } }) {
  const product = DEMO_MATERIALS.find((p) => p.sku === params.sku) ?? DEMO_MATERIALS[0];

  const [selectedDimIdx, setSelectedDimIdx] = useState(0);
  const [selectedFinishIdx, setSelectedFinishIdx] = useState(0);
  const [quantity, setQuantity] = useState(10);

  const activeDim = product.dimensions[selectedDimIdx];
  const activeFinish = product.finishes[selectedFinishIdx];

  // Material-Volume Calculator (m³)
  const { totalVolumeM3, estimatedTotalKes } = useMemo(() => {
    const volPerPiece =
      (activeDim.thicknessMm / 1000) * (activeDim.widthMm / 1000) * (activeDim.lengthMm / 1000);
    const totalVol = volPerPiece * quantity;
    const totalKes = product.priceKes * (activeDim.lengthMm / 1000) * quantity;
    return {
      totalVolumeM3: totalVol.toFixed(3),
      estimatedTotalKes: Math.round(totalKes).toLocaleString(),
    };
  }, [activeDim, quantity, product.priceKes]);

  return (
    <main className="bg-warm-ivory text-ink-primary min-h-screen py-12">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 md:px-8 lg:grid-cols-12">
        {/* Left: Editorial Gallery */}
        <div className="space-y-4 lg:col-span-7">
          <div className="bg-ivory-light border-subtle-border relative aspect-[4/3] overflow-hidden border">
            <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
            <span className="bg-warm-ivory/90 border-subtle-border absolute bottom-4 left-4 border px-3 py-1.5 font-mono text-[11px] tracking-wider">
              FIG 01 — {product.name.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Right: Specification & Demo Bag Panel */}
        <div className="space-y-6 lg:col-span-5">
          <div className="text-ink-secondary flex items-center justify-between font-mono text-xs">
            <span>{product.category.toUpperCase()} / COLLECTION 001</span>
            <span>SKU: {product.sku}</span>
          </div>

          <h1 className="text-forest-ink font-serif text-4xl tracking-tight">{product.name}</h1>
          <p className="text-ink-secondary text-sm leading-relaxed">{product.description}</p>

          {/* Price Box */}
          <div className="border-subtle-border bg-ivory-light rounded border p-4">
            <div className="flex items-baseline gap-2">
              <span className="text-forest-ink font-serif text-2xl">
                KES {product.priceKes.toLocaleString()}
              </span>
              <span className="text-ink-secondary font-mono text-xs">
                / {product.unit} (Illustrative)
              </span>
            </div>
            <div className="text-ink-secondary mt-1.5 flex items-center gap-2 text-xs">
              <span className="bg-forest-ink h-2 w-2 rounded-full" />
              <span>Demo Stock: Available in Nairobi</span>
            </div>
          </div>

          {/* Dimension Selector */}
          <div className="space-y-2">
            <div className="flex justify-between font-mono text-xs">
              <span className="text-ink-secondary">DIMENSION (T × W × L)</span>
              <span>{activeDim.label}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {product.dimensions.map((dim, idx) => (
                <button
                  key={dim.label}
                  onClick={() => setSelectedDimIdx(idx)}
                  className={`rounded border px-2 py-2.5 font-mono text-xs transition-colors ${
                    idx === selectedDimIdx
                      ? "bg-forest-ink text-warm-ivory border-forest-ink"
                      : "bg-ivory-light text-ink-primary border-subtle-border hover:border-forest-ink"
                  }`}
                >
                  {dim.label}
                </button>
              ))}
            </div>
          </div>

          {/* Finish Swatches */}
          <div className="space-y-2">
            <div className="flex justify-between font-mono text-xs">
              <span className="text-ink-secondary">SURFACE FINISH</span>
              <span>{activeFinish.name}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {product.finishes.map((finish, idx) => (
                <button
                  key={finish.name}
                  onClick={() => setSelectedFinishIdx(idx)}
                  className={`flex items-center gap-2 rounded border p-2 text-xs transition-colors ${
                    idx === selectedFinishIdx
                      ? "border-forest-ink bg-ivory-light font-semibold"
                      : "border-subtle-border bg-transparent"
                  }`}
                >
                  <span
                    className="border-subtle-border h-4 w-4 shrink-0 rounded-sm border"
                    style={{ backgroundColor: finish.swatchHex }}
                  />
                  <span className="truncate">{finish.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Material-Volume Calculator */}
          <div className="border-subtle-border bg-ivory-light space-y-3 rounded border p-4">
            <div className="text-ink-secondary flex justify-between font-mono text-xs">
              <span className="text-ink-primary font-semibold">Material-Volume Calculator</span>
              <span>Illustrative</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-ink-secondary mb-1 block font-mono text-[11px]">
                  Length (m)
                </label>
                <input
                  type="text"
                  readOnly
                  value={(activeDim.lengthMm / 1000).toFixed(1)}
                  className="bg-warm-ivory border-subtle-border w-full rounded border px-3 py-1.5 font-mono text-sm"
                />
              </div>
              <div>
                <label className="text-ink-secondary mb-1 block font-mono text-[11px]">
                  Quantity (pieces)
                </label>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                  className="border-subtle-border w-full rounded border bg-white px-3 py-1.5 font-mono text-sm"
                />
              </div>
            </div>
            <div className="border-subtle-border flex items-baseline justify-between border-t pt-2">
              <div>
                <span className="text-ink-secondary block font-mono text-[10px]">
                  Calculated Total Volume
                </span>
                <span className="text-forest-ink font-mono text-lg font-bold">
                  {totalVolumeM3} m³
                </span>
              </div>
              <div className="text-right">
                <span className="text-ink-secondary block font-mono text-[10px]">
                  Illustrative Estimate
                </span>
                <span className="text-walnut font-mono text-lg font-bold">
                  KES {estimatedTotalKes}
                </span>
              </div>
            </div>
          </div>

          {/* Add to Demo Bag */}
          <button className="bg-forest-ink hover:bg-forest-ink/90 text-warm-ivory flex w-full items-center justify-center gap-2 rounded py-3.5 font-mono text-xs tracking-widest uppercase transition-colors">
            <ShoppingBag className="h-4 w-4" />
            <span>Add to Demo Bag</span>
          </button>
          <p className="text-ink-secondary text-center font-mono text-[11px]">
            Public interactive demonstration — no real payment or order processing.
          </p>
        </div>
      </div>
    </main>
  );
}
```

---

## 11. `app/journal/page.tsx`

```tsx
import { JOURNAL_ARTICLES } from "@/data/materials";

export default function JournalPage() {
  return (
    <main className="bg-warm-ivory min-h-screen py-16">
      <div className="mx-auto max-w-[1440px] space-y-12 px-4 md:px-8">
        <div className="border-subtle-border border-b pb-8">
          <span className="text-ink-secondary font-mono text-xs tracking-widest uppercase">
            Githara Timber Co. — Editorial Publication
          </span>
          <h1 className="text-forest-ink mt-2 font-serif text-5xl">THE MATERIAL JOURNAL</h1>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {JOURNAL_ARTICLES.map((article) => (
            <article
              key={article.slug}
              id={article.slug}
              className="bg-ivory-light border-subtle-border space-y-3 rounded border p-6"
            >
              <div className="text-ink-secondary flex justify-between font-mono text-[11px]">
                <span>{article.category}</span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="text-forest-ink font-serif text-2xl">{article.title}</h2>
              <p className="text-ink-secondary text-sm leading-relaxed">{article.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
```

---

## 12. `app/about/page.tsx`

```tsx
export default function AboutPage() {
  return (
    <main className="bg-warm-ivory min-h-screen py-16">
      <div className="mx-auto max-w-[1440px] space-y-16 px-4 md:px-8">
        <section className="max-w-3xl space-y-4">
          <span className="text-ink-secondary font-mono text-xs tracking-widest uppercase">
            About Githara
          </span>
          <h1 className="text-forest-ink font-serif text-5xl leading-tight">
            MATERIALS FOR THINGS THAT LAST.
          </h1>
          <p className="text-ink-secondary text-base leading-relaxed">
            Githara Timber Co. is a Nairobi-based architectural material atelier dedicated to
            kiln-dried hardwoods, precision-milled panels, and enduring East African interiors.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              num: "01 — SOURCING & KILN-DRYING",
              title: "Controlled Equilibrium",
              body: "Responsibly harvested East African hardwoods undergo slow, computer-monitored kiln schedules to reach 8–10% moisture content.",
            },
            {
              num: "02 — ARCHITECTURAL GRADING",
              title: "Select & Quarter-Sawn",
              body: "Boards are sorted by grain orientation, color consistency, and structural soundness for continuous wall paneling and bespoke cabinetry.",
            },
            {
              num: "03 — SURFACE & FINISH",
              title: "Precision Planing",
              body: "Every board and panel is surfaced four sides (S4S) or calibrated to exact millimeter tolerances.",
            },
          ].map((pillar) => (
            <div
              key={pillar.num}
              className="bg-ivory-light border-subtle-border space-y-3 rounded border p-6"
            >
              <span className="text-ink-secondary font-mono text-[10px] tracking-widest">
                {pillar.num}
              </span>
              <h2 className="text-forest-ink font-serif text-2xl">{pillar.title}</h2>
              <p className="text-ink-secondary text-sm leading-relaxed">{pillar.body}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
```

---

## Notes

- Placeholder images live in `public/images/` (`oak-timber.jpg`,
  `birch-ply.jpg`, `mvule-plank.jpg`, `walnut-door.jpg`, `hero-interior.jpg`,
  journal images). Replace with licensed demo assets.
- `Navbar` and `DemoBagDrawer` require a client-level parent to hold bag state
  (e.g. a `StorefrontShell` client component) and pass `bagCount`,
  `onOpenBag`, `onOpenSearch`, `items`, `onUpdateQty`, `onRemove`.
- All prices in KES and stock indicators are illustrative.
