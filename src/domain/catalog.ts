import { moneyFromMajor, type Money } from "./money.ts";

export type Availability = "in-stock" | "low-stock" | "quote-required";
export type PricingUnit = "sheet" | "linear-metre" | "item";

export type AvailabilityTone = "success" | "warning" | "neutral";

export type ProductSize = {
  thicknessMm?: number;
  widthMm?: number;
  lengthMm?: number;
};

export type Product = {
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  species: string;
  price: Money;
  pricingUnit: PricingUnit;
  availability: Availability;
  summary: string;
  description: string;
  dimensions: string;
  sku: string;
  image: string;
  size?: ProductSize;
  featured?: boolean;
};

export type Category = {
  slug: string;
  name: string;
  note: string;
  description: string;
};

export const availabilityLabels: Record<Availability, string> = {
  "in-stock": "In stock",
  "low-stock": "Low stock",
  "quote-required": "Specification-led",
};

export const availabilityTones: Record<Availability, AvailabilityTone> = {
  "in-stock": "success",
  "low-stock": "warning",
  "quote-required": "neutral",
};

export const pricingUnitLabels: Record<PricingUnit, string> = {
  sheet: "per sheet",
  "linear-metre": "per linear metre",
  item: "per item",
};

export const categories: Category[] = [
  {
    slug: "construction-timber",
    name: "Construction Timber",
    note: "Structural lengths, battens and roofing timber.",
    description:
      "Structural and framing timber for building work. Grade, treatment and length confirmation happen before an order is accepted.",
  },
  {
    slug: "hardwood-furniture",
    name: "Hardwood & Furniture",
    note: "Boards and joinery materials selected for craft.",
    description:
      "Hardwood and joinery stock for furniture makers and interior specialists. Species, moisture content and matching are confirmed per batch.",
  },
  {
    slug: "boards-panels",
    name: "Boards & Panels",
    note: "Plywood, MDF, blockboard and decorative panels.",
    description:
      "Sheet materials for cabinetry, fit-out and structural panel work, sold by full sheet unless a cutting service is agreed.",
  },
  {
    slug: "doors-interiors",
    name: "Doors & Interiors",
    note: "Doors, frames, skirting and interior finishes.",
    description:
      "Interior mouldings, skirting and door components. Profile and finish availability are confirmed before production or dispatch.",
  },
  {
    slug: "flooring-exterior",
    name: "Flooring & Exterior",
    note: "Decking, cladding and exterior wood products.",
    description:
      "Exterior-grade decking and cladding products. Treatment, fixing specification and weathering expectations are confirmed at quotation.",
  },
  {
    slug: "finishes-accessories",
    name: "Finishes & Accessories",
    note: "Adhesives, oils, hardware and workshop essentials.",
    description:
      "Finishes, adhesives and hardware to complete timber work. Product compatibility and coverage are checked before purchase.",
  },
];

export const products: Product[] = [
  {
    slug: "marine-plywood-18mm",
    name: "Marine Plywood Sheet",
    categorySlug: "boards-panels",
    categoryName: "Boards & Panels",
    species: "Hardwood veneer",
    price: moneyFromMajor(6850),
    pricingUnit: "sheet",
    availability: "in-stock",
    summary:
      "Structural panel suited to cabinetry carcasses and moisture-aware interior applications.",
    description:
      "A full 18 mm marine plywood sheet for cabinetry and moisture-aware interior work. Confirm the adhesive class and face grade required for your application before ordering.",
    dimensions: "18 mm x 1220 mm x 2440 mm",
    sku: "GT-BRD-PLY-018",
    image: "/images/demo/plywood-sheet.svg",
    size: { thicknessMm: 18, widthMm: 1220, lengthMm: 2440 },
    featured: true,
  },
  {
    slug: "planed-cypress-2x4",
    name: "Planed Cypress Timber",
    categorySlug: "construction-timber",
    categoryName: "Construction Timber",
    species: "Cypress (demo record)",
    price: moneyFromMajor(420),
    pricingUnit: "linear-metre",
    availability: "low-stock",
    summary:
      "Planed construction timber for framing, battens and visible interior work where specified.",
    description:
      "Planed cypress for framing, battens and visible interior work. Sold per linear metre; confirm the required lengths and treatment before checkout.",
    dimensions: "50 mm x 100 mm x custom length",
    sku: "GT-CON-CYP-204",
    image: "/images/demo/timber-length.svg",
    size: { thicknessMm: 50, widthMm: 100, lengthMm: 1000 },
    featured: true,
  },
  {
    slug: "oak-veneer-mdf-18mm",
    name: "Oak Veneer MDF Panel",
    categorySlug: "boards-panels",
    categoryName: "Boards & Panels",
    species: "MDF core, oak veneer",
    price: moneyFromMajor(12400),
    pricingUnit: "sheet",
    availability: "quote-required",
    summary:
      "Decorative panel for furniture and joinery. Veneer matching and batch confirmation required before order.",
    description:
      "Decorative oak-veneer MDF for furniture and joinery. Veneer matching, batch and edge treatment are confirmed by quotation before any order is accepted.",
    dimensions: "18 mm x 1220 mm x 2440 mm",
    sku: "GT-BRD-MDF-OV18",
    image: "/images/demo/veneer-panel.svg",
    size: { thicknessMm: 18, widthMm: 1220, lengthMm: 2440 },
    featured: true,
  },
  {
    slug: "hardwood-decking-board",
    name: "Hardwood Decking Board",
    categorySlug: "flooring-exterior",
    categoryName: "Flooring & Exterior",
    species: "Hardwood (demo record)",
    price: moneyFromMajor(1850),
    pricingUnit: "linear-metre",
    availability: "in-stock",
    summary:
      "Exterior-grade decking profile for terraces and walkways. Treatment and fixing spec confirmed at quotation.",
    description:
      "Exterior-grade hardwood decking for terraces and walkways. Sold per linear metre; treatment, profile and fixing specification are confirmed before dispatch.",
    dimensions: "25 mm x 140 mm x custom length",
    sku: "GT-EXT-DEC-2514",
    image: "/images/demo/decking-board.svg",
    size: { thicknessMm: 25, widthMm: 140, lengthMm: 1000 },
    featured: true,
  },
  {
    slug: "mahogany-joinery-board",
    name: "Mahogany Joinery Board",
    categorySlug: "hardwood-furniture",
    categoryName: "Hardwood & Furniture",
    species: "Mahogany (demo record)",
    price: moneyFromMajor(3200),
    pricingUnit: "linear-metre",
    availability: "in-stock",
    summary: "Hardwood board for furniture frames and joinery components with visible grain.",
    description:
      "Mahogany joinery stock for furniture frames and interior components. Grain matching and moisture content are confirmed per batch before ordering.",
    dimensions: "25 mm x 150 mm x custom length",
    sku: "GT-HDW-MAH-2515",
    image: "/images/demo/timber-length.svg",
    size: { thicknessMm: 25, widthMm: 150, lengthMm: 1000 },
  },
  {
    slug: "primed-mdf-skirting",
    name: "Primed MDF Skirting",
    categorySlug: "doors-interiors",
    categoryName: "Doors & Interiors",
    species: "Primed MDF",
    price: moneyFromMajor(480),
    pricingUnit: "linear-metre",
    availability: "low-stock",
    summary: "Primed skirting profile for interior finishing, sold by the linear metre.",
    description:
      "Primed MDF skirting for interior finishing. Confirm profile height and run lengths before checkout; cutting and installation are not included in this demo.",
    dimensions: "15 mm x 95 mm x custom length",
    sku: "GT-INT-SKT-1595",
    image: "/images/demo/veneer-panel.svg",
    size: { thicknessMm: 15, widthMm: 95, lengthMm: 1000 },
  },
  {
    slug: "brushed-brass-cabinet-handle",
    name: "Brushed Brass Cabinet Handle",
    categorySlug: "finishes-accessories",
    categoryName: "Finishes & Accessories",
    species: "Solid brass (demo record)",
    price: moneyFromMajor(950),
    pricingUnit: "item",
    availability: "in-stock",
    summary: "128 mm centre-to-centre cabinet pull with a brushed brass finish.",
    description:
      "A brushed brass cabinet pull for joinery and furniture projects. Confirm fixing centres and screw length against your door thickness before ordering.",
    dimensions: "128 mm centre-to-centre",
    sku: "GT-FIN-HDL-128",
    image: "/images/demo/hardware.svg",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((product) => product.categorySlug === categorySlug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured);
}
