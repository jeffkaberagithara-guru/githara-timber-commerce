import { moneyFromMajor, type Money } from "./money.ts";

export type Availability = "in-stock" | "low-stock" | "quote-required";
export type PricingUnit = "linear-metre" | "square-metre" | "sheet" | "item";

export type AvailabilityTone = "success" | "warning" | "neutral";

export type ProductSize = {
  thicknessMm?: number;
  widthMm?: number;
  lengthMm?: number;
};

export type DimensionOption = ProductSize & {
  label: string;
};

export type MaterialFinish = {
  name: string;
  swatchHex: string;
};

export type Product = {
  slug: string;
  sku: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  species: string;
  grade: string;
  moistureContent: string;
  densityKgM3: number;
  jankaHardnessN?: number;
  price: Money;
  pricingUnit: PricingUnit;
  availability: Availability;
  summary: string;
  description: string;
  dimensions: string;
  applications: string[];
  dimensionOptions: DimensionOption[];
  finishes: MaterialFinish[];
  size?: ProductSize;
  image: string;
  featured?: boolean;
};

export type Category = {
  slug: string;
  name: string;
  note: string;
  description: string;
  image: string;
};

export const availabilityLabels: Record<Availability, string> = {
  "in-stock": "Demo in stock",
  "low-stock": "Limited (demo)",
  "quote-required": "Specification-led",
};

export const availabilityTones: Record<Availability, AvailabilityTone> = {
  "in-stock": "success",
  "low-stock": "warning",
  "quote-required": "neutral",
};

export const pricingUnitLabels: Record<PricingUnit, string> = {
  "linear-metre": "per linear metre",
  "square-metre": "per square metre",
  sheet: "per sheet",
  item: "per item",
};

export const categories: Category[] = [
  {
    slug: "timber",
    name: "Timber",
    note: "Structural lengths and milled sections.",
    description:
      "Framing, battens and milled lengths. Grade, moisture content and treatment are illustrative in this showcase.",
    image: "/images/demo/category-timber.svg",
  },
  {
    slug: "hardwood",
    name: "Hardwood",
    note: "Boards selected for craft and grain.",
    description:
      "Dense hardwoods for furniture, joinery and interiors, presented with species and dimension notes.",
    image: "/images/demo/category-hardwood.svg",
  },
  {
    slug: "boards-panels",
    name: "Boards & Panels",
    note: "Ply, veneer and engineered sheets.",
    description:
      "Sheet materials for cabinetry, fit-out and panel work, sold by the sheet unless a cutting service is agreed.",
    image: "/images/demo/category-boards-panels.svg",
  },
  {
    slug: "doors-frames",
    name: "Doors & Frames",
    note: "Architectural doors and interior components.",
    description:
      "Door blanks, frames and interior components. Profile and finish availability would be confirmed before production.",
    image: "/images/demo/category-doors-frames.svg",
  },
  {
    slug: "flooring",
    name: "Flooring",
    note: "Boards and planks for floors.",
    description:
      "Engineered and solid flooring presented with wear-layer and finish context for specification.",
    image: "/images/demo/category-flooring.svg",
  },
  {
    slug: "woodcraft",
    name: "Woodcraft & Accessories",
    note: "Objects, offcuts and finishing pieces.",
    description:
      "Small-format woodcraft, sample pieces and finishing accessories to complete a project.",
    image: "/images/demo/category-woodcraft.svg",
  },
];

export const products: Product[] = [
  {
    slug: "premium-oak-timber",
    sku: "GTH-HWD-001",
    name: "Premium Oak Timber",
    categorySlug: "hardwood",
    categoryName: "Hardwood",
    species: "Quercus alba (White Oak)",
    grade: "FAS / Select (illustrative)",
    moistureContent: "8% – 10% (illustrative)",
    densityKgM3: 755,
    jankaHardnessN: 6000,
    price: moneyFromMajor(6400),
    pricingUnit: "linear-metre",
    availability: "in-stock",
    summary:
      "Natural white oak with a distinctive grain character, presented for furniture and interior specification.",
    description:
      "A showcase record for white oak timber with a clean, straight grain and warm mid-tone. Suitable for carefully crafted furniture, interior cladding and architectural joinery. Dimensions, grade and moisture values are illustrative demo data.",
    dimensions: "25 × 150 × 2400 mm",
    applications: [
      "Custom architectural cabinetry and millwork",
      "Solid hardwood dining and boardroom tables",
      "Interior wall cladding and acoustic battens",
      "Stair treads and handrails",
    ],
    dimensionOptions: [
      { label: "25 × 150 × 2400 mm", thicknessMm: 25, widthMm: 150, lengthMm: 2400 },
      { label: "50 × 200 × 3000 mm", thicknessMm: 50, widthMm: 200, lengthMm: 3000 },
      { label: "50 × 250 × 3600 mm", thicknessMm: 50, widthMm: 250, lengthMm: 3600 },
    ],
    finishes: [
      { name: "Raw kiln-dried", swatchHex: "#E6DFD3" },
      { name: "Planed all round", swatchHex: "#DFC3A5" },
      { name: "Natural matte oil", swatchHex: "#B9875D" },
    ],
    size: { thicknessMm: 25, widthMm: 150, lengthMm: 2400 },
    image: "/images/demo/oak-timber.svg",
    featured: true,
  },
  {
    slug: "baltic-birch-ply",
    sku: "GTH-PLY-018",
    name: "Baltic Birch Architectural Ply",
    categorySlug: "boards-panels",
    categoryName: "Boards & Panels",
    species: "Betula pendula",
    grade: "B/BB (illustrative)",
    moistureContent: "7% – 9% (illustrative)",
    densityKgM3: 680,
    price: moneyFromMajor(11200),
    pricingUnit: "sheet",
    availability: "in-stock",
    summary:
      "Multi-ply birch core engineered for dimensional stability and clean exposed-edge joinery.",
    description:
      "An architectural birch plywood showcase record with a dense multi-ply edge and a smooth sanded face. Presented for cabinet carcasses, shelving and acoustic panels. All values are illustrative.",
    dimensions: "18 × 1220 × 2440 mm",
    applications: [
      "Cabinet carcasses",
      "Exposed-edge shelving",
      "Acoustic panels",
      "Furniture prototyping",
    ],
    dimensionOptions: [
      { label: "18 × 1220 × 2440 mm", thicknessMm: 18, widthMm: 1220, lengthMm: 2440 },
      { label: "24 × 1220 × 2440 mm", thicknessMm: 24, widthMm: 1220, lengthMm: 2440 },
    ],
    finishes: [{ name: "Raw sanded", swatchHex: "#EDE5D5" }],
    size: { thicknessMm: 18, widthMm: 1220, lengthMm: 2440 },
    image: "/images/demo/birch-ply.svg",
    featured: true,
  },
  {
    slug: "kiln-dried-mvule-plank",
    sku: "GTH-MVU-014",
    name: "Kiln-Dried Mvule Plank",
    categorySlug: "timber",
    categoryName: "Timber",
    species: "Milicia excelsa",
    grade: "Select (illustrative)",
    moistureContent: "10% – 12% (illustrative)",
    densityKgM3: 660,
    price: moneyFromMajor(4850),
    pricingUnit: "linear-metre",
    availability: "low-stock",
    summary:
      "A classic East African hardwood showcase record, presented for doors, frames and joinery.",
    description:
      "A demo record for mvule, a hardwood known for golden-brown interlocking grain. Presented for exterior doors, window frames and architectural joinery. Figures and stock states are illustrative.",
    dimensions: "50 × 150 × 2400 mm",
    applications: ["Exterior doors", "Window frames", "Architectural joinery", "Stair components"],
    dimensionOptions: [
      { label: "50 × 150 × 2400 mm", thicknessMm: 50, widthMm: 150, lengthMm: 2400 },
      { label: "50 × 200 × 3000 mm", thicknessMm: 50, widthMm: 200, lengthMm: 3000 },
    ],
    finishes: [
      { name: "Planed all round", swatchHex: "#B9875D" },
      { name: "Sanded", swatchHex: "#C9A273" },
    ],
    size: { thicknessMm: 50, widthMm: 150, lengthMm: 2400 },
    image: "/images/demo/mvule-plank.svg",
    featured: true,
  },
  {
    slug: "walnut-flush-door",
    sku: "GTH-DOR-044",
    name: "Walnut Flush Architectural Door",
    categorySlug: "doors-frames",
    categoryName: "Doors & Frames",
    species: "Juglans nigra",
    grade: "Architectural (illustrative)",
    moistureContent: "8% – 10% (illustrative)",
    densityKgM3: 640,
    price: moneyFromMajor(42000),
    pricingUnit: "item",
    availability: "quote-required",
    summary:
      "A solid-core flush door concept, veneered in book-matched walnut for refined interiors.",
    description:
      "A showcase concept for a solid-core architectural flush door with a book-matched black walnut face. Presented for residential suites, executive offices and boutique hospitality. Made-to-order details are illustrative.",
    dimensions: "44 × 900 × 2100 mm",
    applications: [
      "Residential suites",
      "Executive offices",
      "Boutique hospitality",
      "Feature interior doors",
    ],
    dimensionOptions: [
      { label: "44 × 900 × 2100 mm", thicknessMm: 44, widthMm: 900, lengthMm: 2100 },
      { label: "44 × 1000 × 2100 mm", thicknessMm: 44, widthMm: 1000, lengthMm: 2100 },
    ],
    finishes: [
      { name: "Matte hardwax oil", swatchHex: "#76533E" },
      { name: "Satin lacquer", swatchHex: "#8A6247" },
    ],
    size: { thicknessMm: 44, widthMm: 900, lengthMm: 2100 },
    image: "/images/demo/walnut-door.svg",
    featured: true,
  },
  {
    slug: "engineered-oak-flooring",
    sku: "GTH-FLR-021",
    name: "Engineered Oak Flooring",
    categorySlug: "flooring",
    categoryName: "Flooring",
    species: "Quercus robur",
    grade: "Select (illustrative)",
    moistureContent: "7% – 9% (illustrative)",
    densityKgM3: 720,
    price: moneyFromMajor(5200),
    pricingUnit: "square-metre",
    availability: "in-stock",
    summary:
      "Wide-plank engineered oak with a natural matte finish, presented for calm interior floors.",
    description:
      "A flooring showcase record for engineered oak planks with a brushed surface and natural matte finish. Presented with wear-layer and finish context. Pricing and technical values are illustrative.",
    dimensions: "15 × 190 × 1900 mm",
    applications: [
      "Residential flooring",
      "Hospitality interiors",
      "Retail fit-out",
      "Feature wall lining",
    ],
    dimensionOptions: [
      { label: "15 × 190 × 1900 mm", thicknessMm: 15, widthMm: 190, lengthMm: 1900 },
      { label: "15 × 240 × 2200 mm", thicknessMm: 15, widthMm: 240, lengthMm: 2200 },
    ],
    finishes: [
      { name: "Natural matte", swatchHex: "#C09A6A" },
      { name: "Smoked oak", swatchHex: "#8C6A48" },
      { name: "White oiled", swatchHex: "#E2D6C1" },
    ],
    size: { thicknessMm: 15, widthMm: 190, lengthMm: 1900 },
    image: "/images/demo/oak-flooring.svg",
    featured: true,
  },
  {
    slug: "oak-veneer-mdf-panel",
    sku: "GTH-PLY-024",
    name: "Oak Veneer MDF Panel",
    categorySlug: "boards-panels",
    categoryName: "Boards & Panels",
    species: "MDF core, oak veneer",
    grade: "Decor (illustrative)",
    moistureContent: "7% – 9% (illustrative)",
    densityKgM3: 740,
    price: moneyFromMajor(12400),
    pricingUnit: "sheet",
    availability: "quote-required",
    summary: "Decorative oak-veneer panel for furniture and joinery with a stable MDF core.",
    description:
      "An oak-veneer MDF showcase record for furniture and interior joinery. Veneer matching, batch and edge treatment would be confirmed per project. Values are illustrative.",
    dimensions: "18 × 1220 × 2440 mm",
    applications: ["Furniture panels", "Wall lining", "Cabinet doors", "Display joinery"],
    dimensionOptions: [
      { label: "18 × 1220 × 2440 mm", thicknessMm: 18, widthMm: 1220, lengthMm: 2440 },
    ],
    finishes: [
      { name: "Natural oak veneer", swatchHex: "#CBB491" },
      { name: "Fumed oak veneer", swatchHex: "#8A6C4C" },
    ],
    size: { thicknessMm: 18, widthMm: 1220, lengthMm: 2440 },
    image: "/images/demo/oak-veneer.svg",
  },
  {
    slug: "treated-cypress-framing",
    sku: "GTH-TMB-042",
    name: "Treated Cypress Framing",
    categorySlug: "timber",
    categoryName: "Timber",
    species: "Cupressus lusitanica (illustrative)",
    grade: "Structural (illustrative)",
    moistureContent: "12% – 15% (illustrative)",
    densityKgM3: 500,
    price: moneyFromMajor(420),
    pricingUnit: "linear-metre",
    availability: "in-stock",
    summary: "Planed cypress framing for battens, studwork and visible interior structures.",
    description:
      "A construction-timber showcase record for planed cypress, presented for framing and battens. Treatment class and length availability would be confirmed for a real specification. Values are illustrative.",
    dimensions: "50 × 100 × 3000 mm",
    applications: ["Studwork and framing", "Battens", "Roof structure", "Visible interior framing"],
    dimensionOptions: [
      { label: "50 × 100 × 3000 mm", thicknessMm: 50, widthMm: 100, lengthMm: 3000 },
      { label: "50 × 150 × 3000 mm", thicknessMm: 50, widthMm: 150, lengthMm: 3000 },
    ],
    finishes: [{ name: "Planed", swatchHex: "#D4BE92" }],
    size: { thicknessMm: 50, widthMm: 100, lengthMm: 3000 },
    image: "/images/demo/cypress.svg",
  },
  {
    slug: "walnut-serving-board",
    sku: "GTH-WCK-007",
    name: "Walnut Serving Board",
    categorySlug: "woodcraft",
    categoryName: "Woodcraft & Accessories",
    species: "Juglans nigra (offcut)",
    grade: "Craft (illustrative)",
    moistureContent: "8% (illustrative)",
    densityKgM3: 640,
    price: moneyFromMajor(3800),
    pricingUnit: "item",
    availability: "in-stock",
    summary: "A small-format walnut board showing how offcuts can become considered objects.",
    description:
      "A woodcraft showcase record for a solid walnut serving board, finished with food-safe oil. Presented as an example of small-format craft. Dimensions and price are illustrative.",
    dimensions: "25 × 300 × 450 mm",
    applications: ["Serving and display", "Kitchen objects", "Giftware", "Material samples"],
    dimensionOptions: [
      { label: "25 × 300 × 450 mm", thicknessMm: 25, widthMm: 300, lengthMm: 450 },
      { label: "40 × 250 × 400 mm", thicknessMm: 40, widthMm: 250, lengthMm: 400 },
    ],
    finishes: [
      { name: "Food-safe oil", swatchHex: "#4E3A2C" },
      { name: "Natural wax", swatchHex: "#6B523D" },
    ],
    size: { thicknessMm: 25, widthMm: 300, lengthMm: 450 },
    image: "/images/demo/walnut-board.svg",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductBySku(sku: string): Product | undefined {
  const value = sku.trim().toLowerCase();
  return products.find((product) => product.sku.toLowerCase() === value);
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

export function getRelatedProducts(slug: string, limit = 4): Product[] {
  const product = getProductBySlug(slug);
  if (!product) return [];
  return products
    .filter((item) => item.slug !== slug && item.categorySlug === product.categorySlug)
    .concat(
      products.filter((item) => item.slug !== slug && item.categorySlug !== product.categorySlug),
    )
    .slice(0, limit);
}
