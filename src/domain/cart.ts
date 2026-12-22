import { getProductBySlug, type Product } from "./catalog.ts";
import { addMoney, moneyFromMinor, multiplyMoney, zeroMoney, type Money } from "./money.ts";

export const MAX_LINE_QUANTITY = 99;
export const MAX_CART_LINES = 20;

export type CartLineInput = {
  slug: string;
  quantity: number;
};

export type CartLineIdentity = {
  slug: string;
  dimensionLabel?: string;
  finish?: string;
};

export function createCartLineId(identity: CartLineIdentity): string {
  return JSON.stringify([
    identity.slug.trim(),
    identity.dimensionLabel?.trim() ?? "",
    identity.finish?.trim() ?? "",
  ]);
}

export type CartLine = {
  product: Product;
  quantity: number;
  lineTotal: Money;
};

export type CartErrorCode = "unknown-product" | "invalid-quantity" | "quantity-capped";

export type CartError = {
  code: CartErrorCode;
  slug: string;
  message: string;
};

export type Cart = {
  lines: CartLine[];
  subtotal: Money;
  itemCount: number;
  requiresQuote: boolean;
};

export function calculateSafeLineTotal(unitMinor: number, quantity: number): Money {
  if (!Number.isSafeInteger(unitMinor) || unitMinor < 0) {
    return zeroMoney("KES");
  }
  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    return zeroMoney("KES");
  }
  const total = unitMinor * quantity;
  if (!Number.isSafeInteger(total)) {
    return moneyFromMinor(Number.MAX_SAFE_INTEGER, "KES");
  }
  return moneyFromMinor(total, "KES");
}

export function parseQuantity(value: unknown): number | null {
  if (typeof value === "number") {
    return Number.isInteger(value) && value >= 1 && value <= MAX_LINE_QUANTITY ? value : null;
  }
  const raw = String(value ?? "").trim();
  if (!/^\d+$/.test(raw)) {
    return null;
  }
  const quantity = Number(raw);
  return Number.isInteger(quantity) && quantity >= 1 && quantity <= MAX_LINE_QUANTITY
    ? quantity
    : null;
}

export function resolveCart(
  input: readonly CartLineInput[],
  lookup: (slug: string) => Product | undefined = getProductBySlug,
): { cart: Cart; errors: CartError[] } {
  const errors: CartError[] = [];
  const merged = new Map<string, number>();

  for (const line of input) {
    const slug = typeof line.slug === "string" ? line.slug.trim() : "";
    const product = slug ? lookup(slug) : undefined;
    if (!product) {
      errors.push({
        code: "unknown-product",
        slug,
        message: `Unknown demo product: ${slug || "(blank)"}.`,
      });
      continue;
    }

    const quantity = typeof line.quantity === "number" ? line.quantity : Number(line.quantity);
    if (!Number.isInteger(quantity) || quantity < 1) {
      errors.push({
        code: "invalid-quantity",
        slug,
        message: "Quantity must be a whole number of at least 1.",
      });
      continue;
    }

    const existing = merged.get(slug) ?? 0;
    const next = existing + quantity;
    if (next > MAX_LINE_QUANTITY) {
      merged.set(slug, MAX_LINE_QUANTITY);
      errors.push({
        code: "quantity-capped",
        slug,
        message: `Quantity for ${product.name} was capped at ${MAX_LINE_QUANTITY}.`,
      });
    } else {
      merged.set(slug, next);
    }
  }

  const lines: CartLine[] = [];
  for (const [slug, quantity] of merged) {
    const product = lookup(slug);
    if (!product) {
      continue;
    }
    lines.push({ product, quantity, lineTotal: multiplyMoney(product.price, quantity) });
  }

  const subtotal = lines.reduce((total, line) => addMoney(total, line.lineTotal), zeroMoney("KES"));

  return {
    cart: {
      lines,
      subtotal,
      itemCount: lines.reduce((total, line) => total + line.quantity, 0),
      requiresQuote: lines.some((line) => line.product.availability === "quote-required"),
    },
    errors,
  };
}

export function parseCartCookie(raw: string | undefined): CartLineInput[] {
  if (!raw) {
    return [];
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) {
    return [];
  }

  const lines: CartLineInput[] = [];
  for (const item of parsed) {
    if (typeof item !== "object" || item === null) {
      continue;
    }
    const record = item as Record<string, unknown>;
    const slug = record.slug;
    const quantity = Number(record.quantity);
    if (
      typeof slug !== "string" ||
      slug.trim().length === 0 ||
      slug.length > 120 ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > MAX_LINE_QUANTITY
    ) {
      continue;
    }
    lines.push({ slug: slug.trim(), quantity });
    if (lines.length >= MAX_CART_LINES) {
      break;
    }
  }
  return lines;
}

export function serializeCartCookie(lines: readonly CartLineInput[]): string {
  const safe = lines
    .filter((line) => typeof line.slug === "string" && line.slug.trim().length > 0)
    .slice(0, MAX_CART_LINES)
    .map((line) => ({
      slug: line.slug.trim(),
      quantity: Math.min(
        MAX_LINE_QUANTITY,
        Math.max(1, Number.isFinite(line.quantity) ? Math.floor(line.quantity) : 1),
      ),
    }));
  return JSON.stringify(safe);
}
