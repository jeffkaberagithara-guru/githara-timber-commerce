import assert from "node:assert/strict";
import { test } from "node:test";
import { validateCheckout, type CheckoutInput } from "../src/domain/checkout.ts";

function input(overrides: Partial<CheckoutInput> = {}): CheckoutInput {
  return {
    fullName: "Demo Customer",
    phone: "0712 345 678",
    email: "",
    deliveryMethod: "collection",
    deliveryAddress: "",
    notes: "",
    ...overrides,
  };
}

test("validateCheckout normalizes a valid collection request", () => {
  const result = validateCheckout(
    input({ fullName: "  Demo   Customer  ", phone: "0712 345 678" }),
  );
  assert.equal(result.ok, true);
  if (!result.ok) {
    return;
  }
  assert.equal(result.value.fullName, "Demo Customer");
  assert.equal(result.value.phone, "0712345678");
  assert.equal(result.value.deliveryMethod, "collection");
  assert.equal(result.value.deliveryAddress, "");
});

test("validateCheckout accepts Kenyan international phone formats", () => {
  for (const phone of ["+254712345678", "254712345678", "0112345678", "+254112345678"]) {
    const result = validateCheckout(input({ phone }));
    assert.equal(result.ok, true, `expected ${phone} to be accepted`);
  }
});

test("validateCheckout requires a usable name and Kenyan mobile number", () => {
  const result = validateCheckout(input({ fullName: "A", phone: "12345" }));
  assert.equal(result.ok, false);
  if (result.ok) {
    return;
  }
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phone);
});

test("validateCheckout rejects malformed optional email but allows blank", () => {
  const malformed = validateCheckout(input({ email: "not-an-email" }));
  assert.equal(malformed.ok, false);
  if (!malformed.ok) {
    assert.ok(malformed.errors.email);
  }
  assert.equal(validateCheckout(input({ email: "" })).ok, true);
});

test("validateCheckout requires an address for a delivery quote", () => {
  const missing = validateCheckout(input({ deliveryMethod: "delivery-quote" }));
  assert.equal(missing.ok, false);
  if (!missing.ok) {
    assert.ok(missing.errors.deliveryAddress);
  }

  const valid = validateCheckout(
    input({
      deliveryMethod: "delivery-quote",
      deliveryAddress: "Demo site, off Mombasa Road, Nairobi",
    }),
  );
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.value.deliveryMethod, "delivery-quote");
    assert.match(valid.value.deliveryAddress, /Mombasa Road/);
  }
});

test("collection ignores a supplied delivery address", () => {
  const result = validateCheckout(
    input({ deliveryMethod: "collection", deliveryAddress: "Somewhere long enough" }),
  );
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.value.deliveryAddress, "");
  }
});

test("validateCheckout rejects unknown delivery methods and long notes", () => {
  const result = validateCheckout(input({ deliveryMethod: "drone", notes: "x".repeat(501) }));
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.errors.deliveryMethod);
    assert.ok(result.errors.notes);
  }
});

test("validateCheckout rejects an over-long name", () => {
  const result = validateCheckout(input({ fullName: "x".repeat(81) }));
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.errors.fullName);
  }
});
