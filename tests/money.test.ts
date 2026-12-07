import assert from "node:assert/strict";
import { test } from "node:test";
import {
  addMoney,
  formatMoney,
  moneyFromMajor,
  moneyFromMinor,
  multiplyMoney,
  sumMoney,
  zeroMoney,
} from "../src/domain/money.ts";

test("moneyFromMajor converts whole shillings into minor units", () => {
  assert.equal(moneyFromMajor(6850).minor, 685_000);
  assert.equal(moneyFromMajor(420).minor, 42_000);
  assert.equal(moneyFromMajor(12.5).minor, 1_250);
  assert.equal(moneyFromMajor(0).currency, "KES");
});

test("moneyFromMinor rejects unsafe or fractional values", () => {
  assert.throws(() => moneyFromMinor(10.5), RangeError);
  assert.throws(() => moneyFromMinor(Number.MAX_SAFE_INTEGER + 2), RangeError);
  assert.throws(() => moneyFromMajor(Number.POSITIVE_INFINITY), RangeError);
});

test("addMoney and sumMoney keep exact minor-unit totals", () => {
  const total = addMoney(moneyFromMajor(100), moneyFromMajor(25.5));
  assert.equal(total.minor, 12_550);
  assert.equal(sumMoney([moneyFromMajor(10), moneyFromMajor(20), moneyFromMajor(30)]).minor, 6_000);
  assert.equal(sumMoney([]).minor, 0);
  assert.equal(zeroMoney().minor, 0);
});

test("multiplyMoney enforces whole non-negative quantities and fails on overflow", () => {
  assert.equal(multiplyMoney(moneyFromMajor(420), 3).minor, 126_000);
  assert.equal(multiplyMoney(moneyFromMajor(420), 0).minor, 0);
  assert.throws(() => multiplyMoney(moneyFromMajor(420), 1.5), RangeError);
  assert.throws(() => multiplyMoney(moneyFromMajor(420), -1), RangeError);
  assert.throws(() => multiplyMoney(moneyFromMinor(Number.MAX_SAFE_INTEGER), 2), RangeError);
});

test("formatMoney displays Kenyan shillings without unnecessary decimals", () => {
  assert.match(formatMoney(moneyFromMajor(6850)), /6,850/);
  assert.match(formatMoney(moneyFromMajor(12.5)), /12\.50/);
  assert.match(formatMoney(moneyFromMajor(0)), /0/);
});
