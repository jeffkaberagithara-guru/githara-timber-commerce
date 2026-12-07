import assert from "node:assert/strict";
import { test } from "node:test";
import { getProductBySlug } from "../src/domain/catalog.ts";
import {
  calculateAreaM2,
  calculateLineTotal,
  calculateVolumeM3,
  roundTo,
} from "../src/domain/pricing.ts";

test("calculateLineTotal uses integer minor-unit arithmetic", () => {
  const product = getProductBySlug("marine-plywood-18mm");
  assert.ok(product);
  const total = calculateLineTotal(product, 3);
  assert.equal(total.minor, 685_000 * 3);
  assert.equal(total.currency, "KES");
});

test("calculateVolumeM3 handles sheets and linear-metre stock", () => {
  const sheetSize = getProductBySlug("marine-plywood-18mm")?.size;
  const cypressSize = getProductBySlug("planed-cypress-2x4")?.size;
  assert.ok(sheetSize);
  assert.ok(cypressSize);

  assert.equal(calculateVolumeM3(sheetSize, 1), 0.0536);
  assert.equal(calculateVolumeM3(sheetSize, 2), 0.1072);
  assert.equal(calculateVolumeM3(cypressSize, 1), 0.005);
  assert.equal(calculateVolumeM3(cypressSize, 3), 0.015);
});

test("calculateVolumeM3 returns zero for incomplete dimensions", () => {
  assert.equal(calculateVolumeM3({ widthMm: 100 }, 2), 0);
});

test("calculateAreaM2 reports sheet area per unit", () => {
  const sheetSize = getProductBySlug("marine-plywood-18mm")?.size;
  assert.ok(sheetSize);
  assert.equal(calculateAreaM2(sheetSize, 1), 2.9768);
  assert.equal(calculateAreaM2(sheetSize, 2), 5.9536);
  assert.equal(calculateAreaM2({ thicknessMm: 18 }, 1), 0);
});

test("quantity guards reject negative values", () => {
  const sheetSize = getProductBySlug("marine-plywood-18mm")?.size;
  assert.ok(sheetSize);
  assert.throws(() => calculateVolumeM3(sheetSize, -1), RangeError);
  assert.throws(() => calculateAreaM2(sheetSize, -1), RangeError);
});

test("roundTo validates decimals and rounds deterministically", () => {
  assert.equal(roundTo(0.05357664, 4), 0.0536);
  assert.equal(roundTo(1.005, 2), 1.01);
  assert.throws(() => roundTo(1, -1), RangeError);
  assert.throws(() => roundTo(1, 9), RangeError);
});
