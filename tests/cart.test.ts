import assert from "node:assert/strict";
import { test } from "node:test";
import {
  MAX_CART_LINES,
  MAX_LINE_QUANTITY,
  calculateSafeLineTotal,
  createCartLineId,
  parseCartCookie,
  parseQuantity,
  resolveCart,
  serializeCartCookie,
} from "../src/domain/cart.ts";

test("createCartLineId distinguishes dimension and finish variants", () => {
  const oak = { slug: "premium-oak-timber", dimensionLabel: "50 � 150 mm", finish: "Sanded" };
  const sameOak = { ...oak };
  const otherFinish = { ...oak, finish: "Oiled" };

  assert.equal(createCartLineId(oak), createCartLineId(sameOak));
  assert.notEqual(createCartLineId(oak), createCartLineId(otherFinish));
  assert.notEqual(createCartLineId(oak), createCartLineId({ slug: "premium-oak-timber" }));
});

test("resolveCart merges duplicate lines and computes totals", () => {
  const { cart, errors } = resolveCart([
    { slug: "premium-oak-timber", quantity: 2 },
    { slug: "premium-oak-timber", quantity: 3 },
    { slug: "kiln-dried-mvule-plank", quantity: 1 },
  ]);

  assert.deepEqual(errors, []);
  assert.equal(cart.lines.length, 2);
  const oak = cart.lines.find((line) => line.product.slug === "premium-oak-timber");
  assert.equal(oak?.quantity, 5);
  assert.equal(oak?.lineTotal.minor, 640_000 * 5);
  assert.equal(cart.itemCount, 6);
  assert.equal(cart.subtotal.minor, 640_000 * 5 + 485_000);
  assert.equal(cart.requiresQuote, false);
});

test("resolveCart reports unknown products and invalid quantities", () => {
  const { cart, errors } = resolveCart([
    { slug: "missing-product", quantity: 1 },
    { slug: "premium-oak-timber", quantity: 0 },
    { slug: "premium-oak-timber", quantity: 1 },
  ]);

  assert.equal(cart.lines.length, 1);
  assert.equal(cart.itemCount, 1);
  assert.equal(errors.length, 2);
  assert.equal(errors[0]?.code, "unknown-product");
  assert.equal(errors[1]?.code, "invalid-quantity");
});

test("resolveCart caps quantities and flags quote-required products", () => {
  const { cart, errors } = resolveCart([
    { slug: "walnut-flush-door", quantity: MAX_LINE_QUANTITY + 10 },
  ]);

  assert.equal(cart.lines[0]?.quantity, MAX_LINE_QUANTITY);
  assert.equal(cart.requiresQuote, true);
  assert.equal(errors.length, 1);
  assert.equal(errors[0]?.code, "quantity-capped");
});

test("resolveCart returns an empty cart for no input", () => {
  const { cart, errors } = resolveCart([]);
  assert.deepEqual(errors, []);
  assert.deepEqual(cart.lines, []);
  assert.equal(cart.itemCount, 0);
  assert.equal(cart.subtotal.minor, 0);
  assert.equal(cart.requiresQuote, false);
});

test("calculateSafeLineTotal clamps unsafe values without throwing", () => {
  assert.equal(calculateSafeLineTotal(640_000, 3).minor, 1_920_000);
  assert.equal(calculateSafeLineTotal(-1, 3).minor, 0);
  assert.equal(calculateSafeLineTotal(640_000, 0).minor, 0);
  assert.equal(calculateSafeLineTotal(Number.MAX_SAFE_INTEGER, 2).minor, Number.MAX_SAFE_INTEGER);
});

test("parseQuantity accepts whole numbers within range", () => {
  assert.equal(parseQuantity("3"), 3);
  assert.equal(parseQuantity(4), 4);
  assert.equal(parseQuantity(` ${MAX_LINE_QUANTITY} `), MAX_LINE_QUANTITY);
  assert.equal(parseQuantity("0"), null);
  assert.equal(parseQuantity("2.5"), null);
  assert.equal(parseQuantity("9.0"), null);
  assert.equal(parseQuantity("abc"), null);
  assert.equal(parseQuantity(String(MAX_LINE_QUANTITY + 1)), null);
});

test("parseCartCookie tolerates malformed or hostile values", () => {
  assert.deepEqual(parseCartCookie(undefined), []);
  assert.deepEqual(parseCartCookie("{not-json"), []);
  assert.deepEqual(parseCartCookie("{}"), []);
  assert.deepEqual(parseCartCookie("null"), []);

  const parsed = parseCartCookie(
    JSON.stringify([
      { slug: "premium-oak-timber", quantity: 2, extra: "ignored" },
      { slug: "", quantity: 1 },
      { slug: "treated-cypress-framing", quantity: -1 },
      { slug: "treated-cypress-framing", quantity: 1 },
      null,
      "string",
    ]),
  );
  assert.deepEqual(parsed, [
    { slug: "premium-oak-timber", quantity: 2 },
    { slug: "treated-cypress-framing", quantity: 1 },
  ]);
});

test("parseCartCookie caps stored line count", () => {
  const raw = JSON.stringify(
    Array.from({ length: MAX_CART_LINES + 5 }, () => ({
      slug: "premium-oak-timber",
      quantity: 1,
    })),
  );
  assert.equal(parseCartCookie(raw).length, MAX_CART_LINES);
});

test("serializeCartCookie sanitizes values and round-trips", () => {
  const serialized = serializeCartCookie([
    { slug: " premium-oak-timber ", quantity: 0 },
    { slug: "treated-cypress-framing", quantity: -5 },
    { slug: "oak-veneer-mdf-panel", quantity: MAX_LINE_QUANTITY + 100 },
    { slug: "", quantity: 4 },
  ]);
  assert.deepEqual(parseCartCookie(serialized), [
    { slug: "premium-oak-timber", quantity: 1 },
    { slug: "treated-cypress-framing", quantity: 1 },
    { slug: "oak-veneer-mdf-panel", quantity: MAX_LINE_QUANTITY },
  ]);
});
