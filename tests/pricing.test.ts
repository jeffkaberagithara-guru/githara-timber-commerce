import assert from "node:assert/strict";
import { test } from "node:test";
import { getProductBySlug } from "../src/domain/catalog.ts";
import {
  calculateAreaM2,
  calculateLineTotal,
  calculateVolumeM3,
  estimateLineTotal,
  roundTo,
} from "../src/domain/pricing.ts";

test("calculateLineTotal uses integer minor-unit arithmetic", () => {
  const product = getProductBySlug("premium-oak-timber");
  assert.ok(product);
  const total = calculateLineTotal(product, 3);
  assert.equal(total.minor, 640_000 * 3);
  assert.equal(total.currency, "KES");
});

test("estimateLineTotal respects the selling unit", () => {
  const oak = getProductBySlug("premium-oak-timber");
  const ply = getProductBySlug("baltic-birch-ply");
  const door = getProductBySlug("walnut-flush-door");
  assert.ok(oak);
  assert.ok(ply);
  assert.ok(door);

  const oakOption = oak.dimensionOptions[0];
  const plyOption = ply.dimensionOptions[0];
  const doorOption = door.dimensionOptions[0];
  assert.ok(oakOption);
  assert.ok(plyOption);
  assert.ok(doorOption);

  assert.equal(estimateLineTotal(oak, oakOption, 1).minor, 640_000 * 2.4);
  assert.equal(estimateLineTotal(ply, plyOption, 1).minor, 1_120_000);
  assert.equal(estimateLineTotal(door, doorOption, 2).minor, 4_200_000 * 2);
});

test("calculateVolumeM3 handles sheets and linear-metre stock", () => {
  const sheetSize = getProductBySlug("baltic-birch-ply")?.size;
  const framingSize = getProductBySlug("treated-cypress-framing")?.size;
  assert.ok(sheetSize);
  assert.ok(framingSize);

  assert.equal(calculateVolumeM3(sheetSize, 1), 0.0536);
  assert.equal(calculateVolumeM3(sheetSize, 2), 0.1072);
  assert.equal(calculateVolumeM3(framingSize, 1), 0.015);
  assert.equal(calculateVolumeM3(framingSize, 3), 0.045);
});

test("calculateVolumeM3 returns zero for incomplete dimensions", () => {
  assert.equal(calculateVolumeM3({ widthMm: 100 }, 2), 0);
});

test("calculateAreaM2 reports sheet area per unit", () => {
  const sheetSize = getProductBySlug("baltic-birch-ply")?.size;
  assert.ok(sheetSize);
  assert.equal(calculateAreaM2(sheetSize, 1), 2.9768);
  assert.equal(calculateAreaM2(sheetSize, 2), 5.9536);
  assert.equal(calculateAreaM2({ thicknessMm: 18 }, 1), 0);
});

test("quantity guards reject negative values", () => {
  const sheetSize = getProductBySlug("baltic-birch-ply")?.size;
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
