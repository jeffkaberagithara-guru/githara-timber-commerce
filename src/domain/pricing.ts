import type { DimensionOption, Product, ProductSize } from "./catalog.ts";
import { moneyFromMinor, multiplyMoney, type Money } from "./money.ts";

export function roundTo(value: number, decimals: number): number {
  if (!Number.isFinite(value)) {
    throw new RangeError("Value must be finite.");
  }
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 8) {
    throw new RangeError("Decimals must be an integer between 0 and 8.");
  }
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function calculateLineTotal(product: Product, quantity: number): Money {
  return multiplyMoney(product.price, quantity);
}

/**
 * Estimates a line total in the product's own selling-unit basis.
 * Linear-metre prices scale by the selected length; square-metre prices scale
 * by the selected face area; sheet and item prices scale by quantity only.
 * The result is an illustrative estimate, not a quotation.
 */
export function estimateLineTotal(
  product: Product,
  dimension: ProductSize,
  quantity: number,
): Money {
  if (!Number.isSafeInteger(quantity) || quantity < 0) {
    throw new RangeError("Quantity must be a non-negative safe integer.");
  }

  let factor = quantity;

  if (product.pricingUnit === "linear-metre") {
    const lengthMm = dimension.lengthMm;
    if (!lengthMm || lengthMm <= 0) {
      return moneyFromMinor(0, product.price.currency);
    }
    factor = (lengthMm / 1000) * quantity;
  }

  if (product.pricingUnit === "square-metre") {
    const { widthMm, lengthMm } = dimension;
    if (!widthMm || !lengthMm || widthMm <= 0 || lengthMm <= 0) {
      return moneyFromMinor(0, product.price.currency);
    }
    factor = ((widthMm * lengthMm) / 1_000_000) * quantity;
  }

  return moneyFromMinor(Math.round(product.price.minor * factor), product.price.currency);
}

export function estimateFromOption(
  product: Product,
  option: DimensionOption,
  quantity: number,
): Money {
  return estimateLineTotal(product, option, quantity);
}

export function calculateVolumeM3(size: ProductSize, quantity = 1): number {
  if (!Number.isFinite(quantity) || quantity < 0) {
    throw new RangeError("Quantity must be a non-negative finite number.");
  }
  const { thicknessMm, widthMm, lengthMm } = size;
  if (!thicknessMm || !widthMm || !lengthMm) {
    return 0;
  }
  const perUnit = (thicknessMm * widthMm * lengthMm) / 1_000_000_000;
  return roundTo(perUnit * quantity, 4);
}

export function calculateAreaM2(size: ProductSize, quantity = 1): number {
  if (!Number.isFinite(quantity) || quantity < 0) {
    throw new RangeError("Quantity must be a non-negative finite number.");
  }
  const { widthMm, lengthMm } = size;
  if (!widthMm || !lengthMm) {
    return 0;
  }
  const perUnit = (widthMm * lengthMm) / 1_000_000;
  return roundTo(perUnit * quantity, 4);
}

export function formatVolumeM3(value: number): string {
  return `${new Intl.NumberFormat("en-KE", { maximumFractionDigits: 4 }).format(value)} m³`;
}

export function formatAreaM2(value: number): string {
  return `${new Intl.NumberFormat("en-KE", { maximumFractionDigits: 3 }).format(value)} m²`;
}
