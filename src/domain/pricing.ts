import type { Product, ProductSize } from "./catalog.ts";
import { multiplyMoney, type Money } from "./money.ts";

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
